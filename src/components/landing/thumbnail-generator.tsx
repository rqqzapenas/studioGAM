'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { generateAttractiveThumbnail } from '@/ai/flows/generate-attractive-thumbnail';
import { useToast } from '@/hooks/use-toast';
import Image from 'next/image';
import { Sparkles } from 'lucide-react';

export default function ThumbnailGenerator() {
  const [videoFile, setVideoFile] = useState<File | null>(null);
  const [videoPreview, setVideoPreview] = useState<string | null>(null);
  const [generatedThumbnail, setGeneratedThumbnail] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setVideoFile(file);
      setGeneratedThumbnail(null);
      const reader = new FileReader();
      reader.onloadend = () => {
        setVideoPreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleGenerateThumbnail = async () => {
    if (!videoFile) {
      toast({
        variant: 'destructive',
        title: 'Nenhum vídeo selecionado',
        description: 'Por favor, envie um vídeo para gerar a thumbnail.',
      });
      return;
    }

    setIsLoading(true);
    setGeneratedThumbnail(null);

    try {
      const reader = new FileReader();
      reader.readAsDataURL(videoFile);
      reader.onload = async () => {
        const videoDataUri = reader.result as string;
        const result = await generateAttractiveThumbnail({ videoDataUri });
        if (result.thumbnailDataUri) {
          setGeneratedThumbnail(result.thumbnailDataUri);
        } else {
            throw new Error('Falha ao gerar a thumbnail');
        }
      };
      reader.onerror = error => {
        throw error;
      }
    } catch (error) {
      console.error(error);
      toast({
        variant: 'destructive',
        title: 'Erro ao gerar thumbnail',
        description: 'Ocorreu um erro ao tentar gerar a thumbnail. Por favor, tente novamente.',
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section className="py-16 px-4 bg-gradient-to-b from-black via-gray-900 to-black">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-black text-center mb-12 font-headline">
          <span className="text-red-500">GERADOR DE THUMBNAIL</span> <span className="text-yellow-400">COM IA</span>
        </h2>
        <Card className="bg-gray-900 border-2 border-yellow-400 text-white">
          <CardHeader>
            <CardTitle className="font-headline text-2xl text-yellow-300">Crie uma Capa Irresistível</CardTitle>
            <CardDescription className="text-gray-300">
              Envie seu vídeo de grau e deixe nossa Inteligência Artificial criar a thumbnail perfeita para viralizar.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid w-full max-w-sm items-center gap-1.5">
              <Label htmlFor="video-upload" className="text-yellow-300">Seu Vídeo</Label>
              <div className="flex gap-2">
                <Input id="video-upload" type="file" accept="video/*" onChange={handleFileChange} className="text-gray-300 file:text-yellow-400 file:font-bold hover:file:bg-yellow-400/20" />
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-center">
                {videoPreview && (
                    <div className="space-y-2">
                        <Label className="text-yellow-300">Preview do Vídeo</Label>
                        <div className="aspect-video bg-black rounded-lg overflow-hidden border border-gray-700">
                            <video src={videoPreview} controls className="w-full h-full object-cover"></video>
                        </div>
                    </div>
                )}
                {isLoading && (
                     <div className="space-y-2 flex flex-col items-center justify-center h-full">
                        <div className="aspect-video bg-black rounded-lg overflow-hidden border border-gray-700 w-full flex items-center justify-center">
                            <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-yellow-400"></div>
                        </div>
                        <p className="text-yellow-300 animate-pulse">Gerando thumbnail...</p>
                    </div>
                )}
                {generatedThumbnail && (
                    <div className="space-y-2">
                        <Label className="text-yellow-300">Thumbnail Gerada</Label>
                        <div className="relative aspect-video bg-black rounded-lg overflow-hidden border-2 border-green-400">
                            <Image src={generatedThumbnail} alt="Generated thumbnail" fill className="object-cover" />
                        </div>
                    </div>
                )}
            </div>
          </CardContent>
          <CardFooter>
            <Button onClick={handleGenerateThumbnail} disabled={!videoFile || isLoading} className="w-full bg-gradient-to-r from-yellow-400 to-red-500 text-black font-black text-lg hover:scale-105 transform transition h-auto py-3">
              <Sparkles className="mr-2 h-5 w-5" />
              {isLoading ? 'Gerando...' : 'Gerar Thumbnail com IA'}
            </Button>
          </CardFooter>
        </Card>
      </div>
    </section>
  );
}
