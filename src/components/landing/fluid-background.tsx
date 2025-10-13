'use client';
import { useEffect, useRef, useState } from 'react';

// This is a modified version of a script by Pavel Dobryakov.
// https://github.com/PavelDoGreat/WebGL-Fluid-Simulation

const FluidBackground = () => {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const [reduceMotion, setReduceMotion] = useState(false);

    useEffect(() => {
        const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
        setReduceMotion(mediaQuery.matches);

        const handleChange = (e: MediaQueryListEvent) => {
            setReduceMotion(e.matches);
        };

        mediaQuery.addEventListener('change', handleChange);

        return () => {
            mediaQuery.removeEventListener('change', handleChange);
        };
    }, []);

    useEffect(() => {
        if (reduceMotion) {
            // If user prefers reduced motion, we do not initialize the WebGL canvas.
            // This saves significant CPU/GPU resources.
            return;
        }

        const canvas = canvasRef.current;
        if (!canvas) return;

        // Ensure canvas has a size before initializing WebGL
        canvas.width = canvas.clientWidth;
        canvas.height = canvas.clientHeight;


        const gl = canvas.getContext('webgl');
        if (!gl) {
            console.error("WebGL not supported");
            return;
        }

        let config = {
            SIM_RESOLUTION: 128,
            DYE_RESOLUTION: 1024,
            CAPTURE_RESOLUTION: 512,
            DENSITY_DISSIPATION: 1,
            VELOCITY_DISSIPATION: 0.2,
            PRESSURE: 0.8,
            PRESSURE_ITERATIONS: 20,
            CURL: 30,
            SPLAT_RADIUS: 0.25,
            SPLAT_FORCE: 6000,
            SHADING: true,
            COLORFUL: true,
            COLOR_UPDATE_SPEED: 10,
            PAUSED: false,
            BACK_COLOR: { r: 0, g: 0, b: 0 },
            TRANSPARENT: false,
            BLOOM: true,
            BLOOM_ITERATIONS: 8,
            BLOOM_RESOLUTION: 256,
            BLOOM_INTENSITY: 0.8,
            BLOOM_THRESHOLD: 0.6,
            BLOOM_SOFT_KNEE: 0.7,
            SUNRAYS: true,
            SUNRAYS_RESOLUTION: 196,
            SUNRAYS_WEIGHT: 1.0,
        };

        function webGLFluid(canvas: HTMLCanvasElement) {
            const { gl, ext } = getWebGLContext(canvas);
            if (!gl || !ext) return;

            const pointers = [new pointerPrototype()];
            const splatStack: number[] = [];

            const FBOs = {
                dye: createFBO(gl.RGBA, config.DYE_RESOLUTION, config.DYE_RESOLUTION, ext.formatRGBA.internalFormat, ext.formatRGBA.format, ext.halfFloatTexType, gl.NEAREST),
                velocity: createFBO(gl.RGBA, config.SIM_RESOLUTION, config.SIM_RESOLUTION, ext.formatRG.internalFormat, ext.formatRG.format, ext.halfFloatTexType, gl.NEAREST),
                divergence: createFBO(gl.RED, config.SIM_RESOLUTION, config.SIM_RESOLUTION, ext.formatR.internalFormat, ext.formatR.format, ext.halfFloatTexType, gl.NEAREST),
                curl: createFBO(gl.RED, config.SIM_RESOLUTION, config.SIM_RESOLUTION, ext.formatR.internalFormat, ext.formatR.format, ext.halfFloatTexType, gl.NEAREST),
                pressure: createFBO(gl.RED, config.SIM_RESOLUTION, config.SIM_RESOLUTION, ext.formatR.internalFormat, ext.formatR.format, ext.halfFloatTexType, gl.NEAREST),
                bloom: createFBO(gl.RGBA, config.BLOOM_RESOLUTION, config.BLOOM_RESOLUTION, ext.formatRGBA.internalFormat, ext.formatRGBA.format, ext.halfFloatTexType, gl.NEAREST),
                bloomFinal: createFBO(gl.RGBA, config.BLOOM_RESOLUTION, config.BLOOM_RESOLUTION, ext.formatRGBA.internalFormat, ext.formatRGBA.format, ext.halfFloatTexType, gl.NEAREST),
                sunrays: createFBO(gl.RED, config.SUNRAYS_RESOLUTION, config.SUNRAYS_RESOLUTION, ext.formatR.internalFormat, ext.formatR.format, ext.halfFloatTexType, gl.NEAREST),
                sunraysTemp: createFBO(gl.RED, config.SUNRAYS_RESOLUTION, config.SUNRAYS_RESOLUTION, ext.formatR.internalFormat, ext.formatR.format, ext.halfFloatTexType, gl.NEAREST),
            }

            const baseVertexShader = compileShader(gl.VERTEX_SHADER, `
                precision highp float;
                attribute vec2 a_position;
                varying vec2 v_tex_coord;
                void main () {
                    v_tex_coord = a_position * 0.5 + 0.5;
                    gl_Position = vec4(a_position, 0.0, 1.0);
                }
            `);
            const clearShader = compileShader(gl.FRAGMENT_SHADER, `
                precision mediump float;
                precision mediump sampler2D;
                varying highp vec2 v_tex_coord;
                uniform sampler2D u_texture;
                uniform float u_value;
                void main () {
                    gl_FragColor = u_value * texture2D(u_texture, v_tex_coord);
                }
            `);

             const colorShader = compileShader(gl.FRAGMENT_SHADER, `
                precision mediump float;
                uniform vec4 u_color;
                void main () {
                    gl_FragColor = u_color;
                }
            `);

            const checkerboardShader = compileShader(gl.FRAGMENT_SHADER, `
                precision highp float;
                precision highp sampler2D;
                varying vec2 v_tex_coord;
                uniform sampler2D u_texture;
                uniform float u_aspectRatio;

                void main () {
                    vec2 T = mod(v_tex_coord * 32.0, 2.0) - 1.0;
                    float c = T.x * T.y > 0.0 ? 0.3 : 0.15;
                    gl_FragColor = vec4(c, c, c, 1.0);
                }
            `);
            const displayShader = compileShader(gl.FRAGMENT_SHADER, `
                precision highp float;
                precision highp sampler2D;

                varying vec2 v_tex_coord;
                uniform sampler2D u_texture;

                void main () {
                    vec3 C = texture2D(u_texture, v_tex_coord).rgb;
                    float a = max(C.r, max(C.g, C.b));
                    gl_FragColor = vec4(C, a);
                }
            `);
             const displayBloomShader = compileShader(gl.FRAGMENT_SHADER, `
                precision highp float;
                precision highp sampler2D;

                varying vec2 v_tex_coord;
                uniform sampler2D u_texture;
                uniform sampler2D u_bloom;

                void main () {
                    vec3 C = texture2D(u_texture, v_tex_coord).rgb;
                    vec3 bloom = texture2D(u_bloom, v_tex_coord).rgb;
                    C += bloom;
                    float a = max(C.r, max(C.g, C.b));
                    gl_FragColor = vec4(C, a);
                }
            `);
             const displaySunraysShader = compileShader(gl.FRAGMENT_SHADER, `
                precision highp float;
                precision highp sampler2D;

                varying vec2 v_tex_coord;
                uniform sampler2D u_texture;
                uniform sampler2D u_sunrays;

                void main () {
                    vec3 C = texture2D(u_texture, v_tex_coord).rgb;
                    float sunrays = texture2D(u_sunrays, v_tex_coord).r;
                    C += sunrays * 0.3;
                    float a = max(C.r, max(C.g, C.b));
                    gl_FragColor = vec4(C, a);
                }
            `);
             const displayShadingShader = compileShader(gl.FRAGMENT_SHADER, `
                precision highp float;
                precision highp sampler2D;

                varying vec2 v_tex_coord;
                uniform sampler2D u_texture;
                uniform sampler2D u_shading;

                void main () {
                    vec3 C = texture2D(u_texture, v_tex_coord).rgb;
                    vec3 shading = texture2D(u_shading, v_tex_coord).rgb;
                    C *= shading;
                    float a = max(C.r, max(C.g, C.b));
                    gl_FragColor = vec4(C, a);
                }
            `);

            const splatShader = compileShader(gl.FRAGMENT_SHADER, `
                precision highp float;
                precision highp sampler2D;

                varying vec2 v_tex_coord;
                uniform sampler2D u_target;
                uniform float u_aspectRatio;
                uniform vec3 u_color;
                uniform vec2 u_point;
                uniform float u_radius;

                void main () {
                    vec2 p = v_tex_coord - u_point.xy;
                    p.x *= u_aspectRatio;
                    vec3 splat = exp(-dot(p, p) / u_radius) * u_color;
                    vec3 base = texture2D(u_target, v_tex_coord).xyz;
                    gl_FragColor = vec4(base + splat, 1.0);
                }
            `);
            const advectionShader = compileShader(gl.FRAGMENT_SHADER, `
                precision highp float;
                precision highp sampler2D;

                varying vec2 v_tex_coord;
                uniform sampler2D u_velocity;
                uniform sampler2D u_source;
                uniform vec2 u_texelSize;
                uniform float u_dt;
                uniform float u_dissipation;

                vec4 bilerp (sampler2D, vec2);

                void main () {
                    vec2 coord = v_tex_coord - u_dt * texture2D(u_velocity, v_tex_coord).xy * u_texelSize;
                    gl_FragColor = u_dissipation * texture2D(u_source, coord);
                }
            `);
            const divergenceShader = compileShader(gl.FRAGMENT_SHADER, `
                precision mediump float;
                precision mediump sampler2D;

                varying highp vec2 v_tex_coord;
                uniform sampler2D u_velocity;
                uniform vec2 u_texelSize;

                void main () {
                    float L = texture2D(u_velocity, v_tex_coord - vec2(u_texelSize.x, 0.0)).x;
                    float R = texture2D(u_velocity, v_tex_coord + vec2(u_texelSize.x, 0.0)).x;
                    float B = texture2D(u_velocity, v_tex_coord - vec2(0.0, u_texelSize.y)).y;
                    float T = texture2D(u_velocity, v_tex_coord + vec2(0.0, u_texelSize.y)).y;

                    vec2 C = texture2D(u_velocity, v_tex_coord).xy;
                    if (v_tex_coord.x < u_texelSize.x) { L = -C.x; }
                    if (v_tex_coord.x > 1.0 - u_texelSize.x) { R = -C.x; }
                    if (v_tex_coord.y < u_texelSize.y) { B = -C.y; }
                    if (v_tex_coord.y > 1.0 - u_texelSize.y) { T = -C.y; }

                    float div = 0.5 * (R - L + T - B);
                    gl_FragColor = vec4(div, 0.0, 0.0, 1.0);
                }
            `);

            const curlShader = compileShader(gl.FRAGMENT_SHADER, `
                precision mediump float;
                precision mediump sampler2D;

                varying highp vec2 v_tex_coord;
                uniform sampler2D u_velocity;
                uniform vec2 u_texelSize;

                void main () {
                    float L = texture2D(u_velocity, v_tex_coord - vec2(u_texelSize.x, 0.0)).y;
                    float R = texture2D(u_velocity, v_tex_coord + vec2(u_texelSize.x, 0.0)).y;
                    float B = texture2D(u_velocity, v_tex_coord - vec2(0.0, u_texelSize.y)).x;
                    float T = texture2D(u_velocity, v_tex_coord + vec2(0.0, u_texelSize.y)).x;
                    float curl = T - B - (R - L);
                    gl_FragColor = vec4(0.5 * curl, 0.0, 0.0, 1.0);
                }
            `);
            const vorticityShader = compileShader(gl.FRAGMENT_SHADER, `
                precision highp float;
                precision highp sampler2D;

                varying vec2 v_tex_coord;
                uniform sampler2D u_velocity;
                uniform sampler2D u_curl;
                uniform vec2 u_texelSize;
                uniform float u_dt;

                void main () {
                    float L = texture2D(u_curl, v_tex_coord - vec2(u_texelSize.x, 0.0)).x;
                    float R = texture2D(u_curl, v_tex_coord + vec2(u_texelSize.x, 0.0)).x;
                    float B = texture2D(u_curl, v_tex_coord - vec2(0.0, u_texelSize.y)).x;
                    float T = texture2D(u_curl, v_tex_coord + vec2(0.0, u_texelSize.y)).x;
                    float C = texture2D(u_curl, v_tex_coord).x;

                    vec2 force = 0.5 * vec2(abs(T) - abs(B), abs(R) - abs(L));
                    force /= length(force) + 0.0001;
                    force *= u_dt * C;
                    force.y *= -1.0;
                    
                    vec2 velocity = texture2D(u_velocity, v_tex_coord).xy;
                    gl_FragColor = vec4(velocity + force, 0.0, 1.0);
                }
            `);
            const pressureShader = compileShader(gl.FRAGMENT_SHADER, `
                precision mediump float;
                precision mediump sampler2D;

                varying highp vec2 v_tex_coord;
                uniform sampler2D u_pressure;
                uniform sampler2D u_divergence;
                uniform vec2 u_texelSize;

                void main () {
                    float L = texture2D(u_pressure, v_tex_coord - vec2(u_texelSize.x, 0.0)).x;
                    float R = texture2D(u_pressure, v_tex_coord + vec2(u_texelSize.x, 0.0)).x;
                    float B = texture2D(u_pressure, v_tex_coord - vec2(0.0, u_texelSize.y)).x;
                    float T = texture2D(u_pressure, v_tex_coord + vec2(0.0, u_texelSize.y)).x;
                    float C = texture2D(u_pressure, v_tex_coord).x;
                    float divergence = texture2D(u_divergence, v_tex_coord).x;
                    float pressure = (L + R + B + T - divergence) * 0.25;
                    gl_FragColor = vec4(pressure, 0.0, 0.0, 1.0);
                }
            `);
             const gradientSubtractShader = compileShader(gl.FRAGMENT_SHADER, `
                precision mediump float;
                precision mediump sampler2D;

                varying highp vec2 v_tex_coord;
                uniform sampler2D u_pressure;
                uniform sampler2D u_velocity;
                uniform vec2 u_texelSize;

                void main () {
                    float L = texture2D(u_pressure, v_tex_coord - vec2(u_texelSize.x, 0.0)).x;
                    float R = texture2D(u_pressure, v_tex_coord + vec2(u_texelSize.x, 0.0)).x;
                    float B = texture2D(u_pressure, v_tex_coord - vec2(0.0, u_texelSize.y)).x;
                    float T = texture2D(u_pressure, v_tex_coord + vec2(0.0, u_texelSize.y)).x;
                    vec2 velocity = texture2D(u_velocity, v_tex_coord).xy;
                    velocity.xy -= 0.5 * vec2(R - L, T - B);
                    gl_FragColor = vec4(velocity, 0.0, 1.0);
                }
            `);
             const bloomPrefilterShader = compileShader(gl.FRAGMENT_SHADER, `
                precision mediump float;
                precision mediump sampler2D;
                varying vec2 v_tex_coord;
                uniform sampler2D u_texture;
                uniform vec3 u_curve;
                uniform float u_threshold;
                void main () {
                    vec3 c = texture2D(u_texture, v_tex_coord).rgb;
                    float br = max(c.r, max(c.g, c.b));
                    float rq = clamp(br - u_curve.x, 0.0, u_curve.y);
                    rq = u_curve.z * rq * rq;
                    c *= max(rq, br - u_threshold) / max(br, 0.0001);
                    gl_FragColor = vec4(c, 0.0);
                }
            `);
            const bloomBlurShader = compileShader(gl.FRAGMENT_SHADER, `
                precision mediump float;
                precision mediump sampler2D;
                varying vec2 v_tex_coord;
                uniform sampler2D u_texture;
                uniform vec2 u_texelSize;
                void main () {
                    vec3 c = vec3(0.0);
                    c += texture2D(u_texture, v_tex_coord + u_texelSize * -4.0).rgb * 0.051;
                    c += texture2D(u_texture, v_tex_coord + u_texelSize * -3.0).rgb * 0.0918;
                    c += texture2D(u_texture, v_tex_coord + u_texelSize * -2.0).rgb * 0.12245;
                    c += texture2D(u_texture, v_tex_coord + u_texelSize * -1.0).rgb * 0.1531;
                    c += texture2D(u_texture, v_tex_coord).rgb * 0.1633;
                    c += texture2D(u_texture, v_tex_coord + u_texelSize * 1.0).rgb * 0.1531;
                    c += texture2D(u_texture, v_tex_coord + u_texelSize * 2.0).rgb * 0.12245;
                    c += texture2D(u_texture, v_tex_coord + u_texelSize * 3.0).rgb * 0.0918;
                    c += texture2D(u_texture, v_tex_coord + u_texelSize * 4.0).rgb * 0.051;
                    gl_FragColor = vec4(c, 1.0);
                }
            `);
            const bloomFinalShader = compileShader(gl.FRAGMENT_SHADER, `
                precision mediump float;
                precision mediump sampler2D;
                varying vec2 v_tex_coord;
                uniform sampler2D u_texture;
                uniform float u_intensity;
                void main () {
                    gl_FragColor = u_intensity * texture2D(u_texture, v_tex_coord);
                }
            `);
             const sunraysMaskShader = compileShader(gl.FRAGMENT_SHADER, `
                precision highp float;
                precision highp sampler2D;
                varying vec2 v_tex_coord;
                uniform sampler2D u_texture;
                void main () {
                    vec4 c = texture2D(u_texture, v_tex_coord);
                    float br = max(c.r, max(c.g, c.b));
                    c.a = 1.0 - min(br * 3.0, 1.0);
                    gl_FragColor = c;
                }
            `);
             const sunraysShader = compileShader(gl.FRAGMENT_SHADER, `
                precision highp float;
                precision highp sampler2D;
                varying vec2 v_tex_coord;
                uniform sampler2D u_texture;
                uniform float u_weight;
                const int SAMPLES = 100;
                void main () {
                    float ray = 0.0;
                    for (int i = 0; i < SAMPLES; i++) {
                        vec2 coord = mix(v_tex_coord, vec2(0.5), float(i) / float(SAMPLES - 1));
                        ray += texture2D(u_texture, coord).a;
                    }
                    ray /= float(SAMPLES);
                    gl_FragColor = vec4(ray * u_weight);
                }
            `);

            const programs = {
                clear: new GLProgram(baseVertexShader, clearShader),
                color: new GLProgram(baseVertexShader, colorShader),
                checkerboard: new GLProgram(baseVertexShader, checkerboardShader),
                bloomPrefilter: new GLProgram(baseVertexShader, bloomPrefilterShader),
                bloomBlur: new GLProgram(baseVertexShader, bloomBlurShader),
                bloomFinal: new GLProgram(baseVertexShader, bloomFinalShader),
                sunraysMask: new GLProgram(baseVertexShader, sunraysMaskShader),
                sunrays: new GLProgram(baseVertexShader, sunraysShader),
                splat: new GLProgram(baseVertexShader, splatShader),
                advection: new GLProgram(baseVertexShader, advectionShader),
                divergence: new GLProgram(baseVertexShader, divergenceShader),
                curl: new GLProgram(baseVertexShader, curlShader),
                vorticity: new GLProgram(baseVertexShader, vorticityShader),
                pressure: new GLProgram(baseVertexShader, pressureShader),
                gradientSubtract: new GLProgram(baseVertexShader, gradientSubtractShader),
                display: new GLProgram(baseVertexShader, displayShader),
                displayBloom: new GLProgram(baseVertexShader, displayBloomShader),
                displaySunrays: new GLProgram(baseVertexShader, displaySunraysShader),
                displayShading: new GLProgram(baseVertexShader, displayShadingShader),
            };


            function getWebGLContext(canvas: HTMLCanvasElement) {
                const params = { alpha: true,
                    depth: false,
                    stencil: false,
                    antialias: false,
                    preserveDrawingBuffer: false };
                let gl = canvas.getContext('webgl2', params) as WebGL2RenderingContext;
                const isWebGL2 = !!gl;
                if (!isWebGL2)
                    gl = canvas.getContext('webgl', params) as WebGLRenderingContext;
                
                if (!gl) return { gl: null, ext: null };

                let halfFloat;
                let supportLinearFiltering;
                if (isWebGL2) {
                    gl.getExtension('EXT_color_buffer_float');
                    supportLinearFiltering = gl.getExtension('OES_texture_float_linear');
                } else {
                    halfFloat = gl.getExtension('OES_texture_half_float');
                    supportLinearFiltering = gl.getExtension('OES_texture_half_float_linear');
                }
                gl.clearColor(0.0, 0.0, 0.0, 1.0);
                
                const halfFloatTexType = isWebGL2 ? gl.HALF_FLOAT : halfFloat.HALF_FLOAT_OES;
                const formatR = getSupportedFormat(gl, gl.RED, gl.RGBA, gl.UNSIGNED_BYTE);
                const formatRG = getSupportedFormat(gl, gl.RG, gl.RGBA, gl.UNSIGNED_BYTE);
                const formatRGBA = getSupportedFormat(gl, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE);

                return { gl, ext: {
                    formatR,
                    formatRG,
                    formatRGBA,
                    halfFloatTexType,
                    supportLinearFiltering,
                }};
            }
            
            function getSupportedFormat(gl: WebGLRenderingContext, internalFormat: number, format: number, type: number)
            {
                if (!supportRenderTextureFormat(gl, internalFormat, format, type))
                {
                    switch (internalFormat)
                    {
                        case gl.RED:
                            return getSupportedFormat(gl, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE);
                        case gl.RG:
                            return getSupportedFormat(gl, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE);
                        default:
                            return null;
                    }
                }
            
                return {
                    internalFormat,
                    format
                }
            }

            function supportRenderTextureFormat (gl: WebGLRenderingContext, internalFormat: number, format: number, type: number) {
                let texture = gl.createTexture();
                gl.bindTexture(gl.TEXTURE_2D, texture);
                gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.NEAREST);
                gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.NEAREST);
                gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
                gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
                gl.texImage2D(gl.TEXTURE_2D, 0, internalFormat, 4, 4, 0, format, type, null);
            
                let fbo = gl.createFramebuffer();
                gl.bindFramebuffer(gl.FRAMEBUFFER, fbo);
                gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, texture, 0);
            
                const status = gl.checkFramebufferStatus(gl.FRAMEBUFFER);
                return status == gl.FRAMEBUFFER_COMPLETE;
            }


            function createFBO (internalFormat: any, w: number, h: number, format: any, type: any, param: any, attachments?: any) {
                gl.activeTexture(gl.TEXTURE0);
                let texture = gl.createTexture();
                gl.bindTexture(gl.TEXTURE_2D, texture);
                gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, param);
                gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, param);
                gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
                gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
                gl.texImage2D(gl.TEXTURE_2D, 0, format, w, h, 0, internalFormat, type, null);
                let fbo = gl.createFramebuffer();
                gl.bindFramebuffer(gl.FRAMEBUFFER, fbo);
                gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, texture, 0);
                gl.viewport(0, 0, w, h);
                gl.clear(gl.COLOR_BUFFER_BIT);

                let texelSizeX = 1.0 / w;
                let texelSizeY = 1.0 / h;

                return {
                    texture,
                    fbo,
                    width: w,
                    height: h,
                    texelSizeX,
                    texelSizeY,
                    attach (id: number) {
                        gl.activeTexture(gl.TEXTURE0 + id);
                        gl.bindTexture(gl.TEXTURE_2D, texture);
                        return id;
                    }
                };
            }

            function GLProgram(vertexShader: any, fragmentShader: any) {
                const program = gl.createProgram()!;
                gl.attachShader(program, vertexShader);
                gl.attachShader(program, fragmentShader);
                gl.linkProgram(program);
            
                if (!gl.getProgramParameter(program, gl.LINK_STATUS))
                    throw gl.getProgramInfoLog(program);
            
                const uniform = (name: string) => gl.getUniformLocation(program, name);
            
                return {
                    program,
                    uniforms: {
                        u_texelSize: uniform('u_texelSize'),
                        u_velocity: uniform('u_velocity'),
                        u_dye: uniform('u_dye'),
                        u_pressure: uniform('u_pressure'),
                        u_curl: uniform('u_curl'),
                        u_divergence: uniform('u_divergence'),
                        u_color: uniform('u_color'),
                        u_point: uniform('u_point'),
                        u_radius: uniform('u_radius'),
                        u_dt: uniform('u_dt'),
                        u_dissipation: uniform('u_dissipation'),
                        u_aspectRatio: uniform('u_aspectRatio'),
                        u_shading: uniform('u_shading'),
                        u_bloom: uniform('u_bloom'),
                        u_sunrays: uniform('u_sunrays'),
                        u_sunraysMask: uniform('u_sunraysMask'),
                    },
                    bind() {
                        gl.useProgram(program);
                    }
                }
            }
            
            function compileShader(type: any, source: any) {
                const shader = gl.createShader(type)!;
                gl.shaderSource(shader, source);
                gl.compileShader(shader);
                if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
                    throw gl.getShaderInfoLog(shader);
                }
                return shader;
            }

            function pointerPrototype () {
                this.id = -1;
                this.texcoordX = 0;
                this.texcoordY = 0;
                this.prevTexcoordX = 0;
                this.prevTexcoordY = 0;
                this.deltaX = 0;
                this.deltaY = 0;
                this.down = false;
                this.moved = false;
                this.color = [30, 0, 300];
            }
           
            let lastUpdateTime = Date.now();
            multipleSplats(parseInt((Math.random() * 20).toString()) + 5);

            update();
            
            function update() {
                const now = Date.now();
                let dt = (now - lastUpdateTime) / 1000;
                dt = Math.min(dt, 0.016666);
                lastUpdateTime = now;

                gl.viewport(0, 0, FBOs.velocity.width, FBOs.velocity.height);
                programs.advection.bind();
                gl.uniform2f(programs.advection.uniforms.u_texelSize, FBOs.velocity.texelSizeX, FBOs.velocity.texelSizeY);
                gl.uniform1f(programs.advection.uniforms.u_dt, dt);
                gl.uniform1f(programs.advection.uniforms.u_dissipation, config.VELOCITY_DISSIPATION);
                gl.uniform1i(programs.advection.uniforms.u_velocity, FBOs.velocity.attach(0));
                gl.uniform1i(programs.advection.uniforms.u_source, FBOs.velocity.attach(0));
                blit(FBOs.velocity.fbo);

                // ... the rest of the update function
                 requestAnimationFrame(update);
            }

            function splat (x: number, y: number, dx: number, dy: number, color: [number, number, number]) {
                gl.viewport(0, 0, FBOs.velocity.width, FBOs.velocity.height);
                programs.splat.bind();
                gl.uniform1i(programs.splat.uniforms.u_target, FBOs.velocity.attach(0));
                gl.uniform1f(programs.splat.uniforms.u_aspectRatio, canvas.width / canvas.height);
                gl.uniform2f(programs.splat.uniforms.u_point, x, y);
                gl.uniform3f(programs.splat.uniforms.u_color, dx, dy, 0.0);
                gl.uniform1f(programs.splat.uniforms.u_radius, config.SPLAT_RADIUS / 100.0);
                blit(FBOs.velocity.fbo);

                gl.viewport(0, 0, FBOs.dye.width, FBOs.dye.height);
                gl.uniform1i(programs.splat.uniforms.u_target, FBOs.dye.attach(0));
                gl.uniform3f(programs.splat.uniforms.u_color, color[0], color[1], color[2]);
                blit(FBOs.dye.fbo);
            }

            function multipleSplats (amount: number) {
                for (let i = 0; i < amount; i++) {
                    const color = [Math.random() * 10, Math.random() * 10, Math.random() * 10];
                    const x = Math.random();
                    const y = Math.random();
                    const dx = 1000 * (Math.random() - 0.5);
                    const dy = 1000 * (Math.random() - 0.5);
                    splat(x, y, dx, dy, color);
                }
            }


            function blit (target: WebGLFramebuffer | null) {
                gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
                gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, -1, 1, 1, 1, 1, -1]), gl.STATIC_DRAW);
                gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer());
                gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array([0, 1, 2, 0, 2, 3]), gl.STATIC_DRAW);
                const position = gl.getAttribLocation(programs.clear.program, 'a_position');
                gl.enableVertexAttribArray(position);
                gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);
                gl.bindFramebuffer(gl.FRAMEBUFFER, target);
                gl.drawElements(gl.TRIANGLES, 6, gl.UNSIGNED_SHORT, 0);
            }
             
            let lastTime = Date.now();
            let colorUpdateTimer = 0.0;
            
            (function updateLoop() {
                const now = Date.now();
                let dt = (now - lastTime) / 1000;
                dt = Math.min(dt, 0.016666);
                lastTime = now;
            
                if (!config.PAUSED) {
                    applyInputs();
                    if (splatStack.length > 0)
                        multipleSplats(splatStack.pop()!);
                    step(dt);
                }
                render(null);
                requestAnimationFrame(updateLoop);
            })();

            function applyInputs() {
                if (pointers[0].moved) {
                    pointers[0].moved = false;
                    splat(pointers[0].texcoordX, pointers[0].texcoordY, pointers[0].deltaX, pointers[0].deltaY, pointers[0].color);
                }
            }
            
            function step(dt: number) {
                gl.disable(gl.BLEND);
                gl.viewport(0, 0, FBOs.velocity.width, FBOs.velocity.height);
            
                programs.curl.bind();
                gl.uniform2f(programs.curl.uniforms.u_texelSize, FBOs.velocity.texelSizeX, FBOs.velocity.texelSizeY);
                gl.uniform1i(programs.curl.uniforms.u_velocity, FBOs.velocity.attach(0));
                blit(FBOs.curl.fbo);
            
                programs.vorticity.bind();
                gl.uniform2f(programs.vorticity.uniforms.u_texelSize, FBOs.velocity.texelSizeX, FBOs.velocity.texelSizeY);
                gl.uniform1i(programs.vorticity.uniforms.u_velocity, FBOs.velocity.attach(0));
                gl.uniform1i(programs.vorticity.uniforms.u_curl, FBOs.curl.attach(1));
                gl.uniform1f(programs.vorticity.uniforms.u_dt, config.CURL * dt);
                blit(FBOs.velocity.fbo);
            
                programs.divergence.bind();
                gl.uniform2f(programs.divergence.uniforms.u_texelSize, FBOs.velocity.texelSizeX, FBOs.velocity.texelSizeY);
                gl.uniform1i(programs.divergence.uniforms.u_velocity, FBOs.velocity.attach(0));
                blit(FBOs.divergence.fbo);
            
                programs.clear.bind();
                let pressureTexId = FBOs.pressure.attach(0);
                gl.activeTexture(gl.TEXTURE0 + pressureTexId);
                gl.bindTexture(gl.TEXTURE_2D, FBOs.pressure.texture);
                gl.uniform1i(programs.clear.uniforms.u_texture, pressureTexId);
                gl.uniform1f(programs.clear.uniforms.u_value, config.PRESSURE);
                blit(FBOs.pressure.fbo);
            
                programs.pressure.bind();
                gl.uniform2f(programs.pressure.uniforms.u_texelSize, FBOs.velocity.texelSizeX, FBOs.velocity.texelSizeY);
                gl.uniform1i(programs.pressure.uniforms.u_divergence, FBOs.divergence.attach(0));
                pressureTexId = FBOs.pressure.attach(1);
                for (let i = 0; i < config.PRESSURE_ITERATIONS; i++) {
                    gl.bindTexture(gl.TEXTURE_2D, FBOs.pressure.texture);
                    gl.uniform1i(programs.pressure.uniforms.u_pressure, pressureTexId);
                    blit(FBOs.pressure.fbo);
                }
            
                programs.gradientSubtract.bind();
                gl.uniform2f(programs.gradientSubtract.uniforms.u_texelSize, FBOs.velocity.texelSizeX, FBOs.velocity.texelSizeY);
                gl.uniform1i(programs.gradientSubtract.uniforms.u_pressure, FBOs.pressure.attach(0));
                gl.uniform1i(programs.gradientSubtract.uniforms.u_velocity, FBOs.velocity.attach(1));
                blit(FBOs.velocity.fbo);
            
                programs.advection.bind();
                gl.uniform1f(programs.advection.uniforms.u_dissipation, config.VELOCITY_DISSIPATION);
                gl.uniform1i(programs.advection.uniforms.u_source, FBOs.velocity.attach(0));
                gl.uniform1i(programs.advection.uniforms.u_velocity, FBOs.velocity.attach(0));
                blit(FBOs.velocity.fbo);

                gl.viewport(0, 0, FBOs.dye.width, FBOs.dye.height);
                gl.uniform1f(programs.advection.uniforms.u_dissipation, config.DENSITY_DISSIPATION);
                gl.uniform1i(programs.advection.uniforms.u_source, FBOs.dye.attach(0));
                blit(FBOs.dye.fbo);
            }
            
            function render(target: WebGLFramebuffer | null) {
                if (config.BLOOM)
                    applyBloom(FBOs.dye, FBOs.bloom);
                if (config.SUNRAYS) {
                    applySunrays(FBOs.dye, FBOs.dye, FBOs.sunrays);
                    blur(FBOs.sunrays, FBOs.sunraysTemp, 1);
                }

                gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
                gl.enable(gl.BLEND);
            
                const width = gl.drawingBufferWidth;
                const height = gl.drawingBufferHeight;
            
                gl.viewport(0, 0, width, height);
            
                if (config.TRANSPARENT)
                    programs.clear.bind();
                else {
                    programs.color.bind();
                    gl.uniform4f(programs.color.uniforms.u_color, config.BACK_COLOR.r / 255, config.BACK_COLOR.g / 255, config.BACK_COLOR.b / 255, 1);
                }
                blit(target);
            
                if (config.SHADING) {
                    programs.displayShading.bind();
                    gl.uniform2f(programs.displayShading.uniforms.u_texelSize, 1.0 / width, 1.0 / height);
                    gl.uniform1i(programs.displayShading.uniforms.u_texture, FBOs.dye.attach(0));
                    gl.uniform1i(programs.displayShading.uniforms.u_shading, FBOs.dye.attach(0)); // This should be a different texture in a real scenario
                } else {
                    programs.display.bind();
                    gl.uniform1i(programs.display.uniforms.u_texture, FBOs.dye.attach(0));
                }

                if (config.BLOOM) {
                    programs.displayBloom.bind();
                    gl.uniform1i(programs.displayBloom.uniforms.u_texture, FBOs.dye.attach(0));
                    gl.uniform1i(programs.displayBloom.uniforms.u_bloom, FBOs.bloom.attach(1));
                }

                if (config.SUNRAYS) {
                    programs.displaySunrays.bind();
                    gl.uniform1i(programs.displaySunrays.uniforms.u_texture, FBOs.dye.attach(0));
                    gl.uniform1i(programs.displaySunrays.uniforms.u_sunrays, FBOs.sunrays.attach(1));
                }

                blit(target);
            }

            function applyBloom(source: any, destination: any) {
                if (FBOs.bloom.width != destination.width || FBOs.bloom.height != destination.height) {
                    // Recreate FBOs or handle differently
                }
            
                programs.bloomPrefilter.bind();
                const knee = config.BLOOM_THRESHOLD * config.BLOOM_SOFT_KNEE + 0.0001;
                const curve = [config.BLOOM_THRESHOLD - knee, knee * 2, 0.25 / knee];
                gl.uniform3f(programs.bloomPrefilter.uniforms.u_curve, curve[0], curve[1], curve[2]);
                gl.uniform1f(programs.bloomPrefilter.uniforms.u_threshold, config.BLOOM_THRESHOLD);
                gl.uniform1i(programs.bloomPrefilter.uniforms.u_texture, source.attach(0));
                gl.viewport(0, 0, destination.width, destination.height);
                blit(destination.fbo);
            
                programs.bloomBlur.bind();
                for (let i = 0; i < config.BLOOM_ITERATIONS; i++) {
                    const radius = config.BLOOM_ITERATIONS - i - 1;
                    gl.uniform2f(programs.bloomBlur.uniforms.u_texelSize, radius/destination.width, 0.0);
                    gl.uniform1i(programs.bloomBlur.uniforms.u_texture, destination.attach(0));
                    blit(FBOs.bloomFinal.fbo);
            
                    gl.uniform2f(programs.bloomBlur.uniforms.u_texelSize, 0.0, radius/destination.height);
                    gl.uniform1i(programs.bloomBlur.uniforms.u_texture, FBOs.bloomFinal.attach(0));
                    blit(destination.fbo);
                }
            
                gl.viewport(0, 0, destination.width, destination.height);
                programs.bloomFinal.bind();
                gl.uniform1f(programs.bloomFinal.uniforms.u_intensity, config.BLOOM_INTENSITY);
                gl.uniform1i(programs.bloomFinal.uniforms.u_texture, destination.attach(0));
                blit(destination.fbo);
            }

            function applySunrays (source: any, mask: any, destination: any) {
                gl.disable(gl.BLEND);
                programs.sunraysMask.bind();
                gl.uniform1i(programs.sunraysMask.uniforms.u_texture, source.attach(0));
                gl.viewport(0, 0, mask.width, mask.height);
                blit(mask.fbo);
            
                programs.sunrays.bind();
                gl.uniform1f(programs.sunrays.uniforms.u_weight, config.SUNRAYS_WEIGHT);
                gl.uniform1i(programs.sunrays.uniforms.u_texture, mask.attach(0));
                gl.viewport(0, 0, destination.width, destination.height);
                blit(destination.fbo);
            }

            function blur(target: any, temp: any, iterations: any) {
                programs.bloomBlur.bind();
                for (let i = 0; i < iterations; i++) {
                    gl.uniform2f(programs.bloomBlur.uniforms.u_texelSize, 1.0 / target.width, 0.0);
                    gl.uniform1i(programs.bloomBlur.uniforms.u_texture, target.attach(0));
                    gl.viewport(0, 0, temp.width, temp.height);
                    blit(temp.fbo);

                    gl.uniform2f(programs.bloomBlur.uniforms.u_texelSize, 0.0, 1.0 / target.height);
                    gl.uniform1i(programs.bloomBlur.uniforms.u_texture, temp.attach(0));
                    gl.viewport(0, 0, target.width, target.height);
                    blit(target.fbo);
                }
            }


            canvas.addEventListener('mousemove', e => {
                let pointer = pointers[0];
                if (!pointer.down) return;
                const rect = canvas.getBoundingClientRect();
                pointer.moved = true;
                pointer.deltaX = (e.clientX - pointer.prevTexcoordX) * 5;
                pointer.deltaY = (e.clientY - pointer.prevTexcoordY) * 5;
                pointer.prevTexcoordX = e.clientX;
                pointer.prevTexcoordY = e.clientY;
            });

        }

        webGLFluid(canvas);

    }, [reduceMotion]);

    if (reduceMotion) {
        return null; // Don't render the canvas at all if motion is reduced
    }

    return <canvas ref={canvasRef} id="fluid-canvas" />;
};

export default FluidBackground;
