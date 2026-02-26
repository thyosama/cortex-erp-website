import type { Config } from "tailwindcss";

const config: Config = {
    darkMode: ["class"],
    content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
  	extend: {
  		colors: {
  			brand: {
  				'50': '#ecfbff',
  				'100': '#d6f5ff',
  				'200': '#aee9ff',
  				'300': '#7bd8ff',
  				'400': '#42c0ff',
  				'500': '#12a8ff',
  				'600': '#0e86cc',
  				'700': '#0b68a0',
  				'800': '#0b4f78',
  				'900': '#0a3b59'
  			},
  			night: {
  				'700': '#132037',
  				'800': '#0f1828',
  				'900': '#0b1220',
  				'950': '#070b14'
  			},
  			background: 'hsl(var(--background))',
  			foreground: 'hsl(var(--foreground))',
  			card: {
  				DEFAULT: 'hsl(var(--card))',
  				foreground: 'hsl(var(--card-foreground))'
  			},
  			popover: {
  				DEFAULT: 'hsl(var(--popover))',
  				foreground: 'hsl(var(--popover-foreground))'
  			},
  			primary: {
  				DEFAULT: 'hsl(var(--primary))',
  				foreground: 'hsl(var(--primary-foreground))'
  			},
  			secondary: {
  				DEFAULT: 'hsl(var(--secondary))',
  				foreground: 'hsl(var(--secondary-foreground))'
  			},
  			muted: {
  				DEFAULT: 'hsl(var(--muted))',
  				foreground: 'hsl(var(--muted-foreground))'
  			},
  			accent: {
  				DEFAULT: 'hsl(var(--accent))',
  				foreground: 'hsl(var(--accent-foreground))'
  			},
  			destructive: {
  				DEFAULT: 'hsl(var(--destructive))',
  				foreground: 'hsl(var(--destructive-foreground))'
  			},
  			border: 'hsl(var(--border))',
  			input: 'hsl(var(--input))',
  			ring: 'hsl(var(--ring))',
  			chart: {
  				'1': 'hsl(var(--chart-1))',
  				'2': 'hsl(var(--chart-2))',
  				'3': 'hsl(var(--chart-3))',
  				'4': 'hsl(var(--chart-4))',
  				'5': 'hsl(var(--chart-5))'
  			}
  		},
  		boxShadow: {
  			glow: '0 0 20px rgba(66,192,255,0.25), 0 0 40px rgba(18,168,255,0.15)'
  		},
  		dropShadow: {
  			glow: [
  				'0 0 8px rgba(66,192,255,0.65)'
  			]
  		},
  		backgroundImage: {
  			'radial-brand': 'radial-gradient(60% 60% at 50% 0%, rgba(18,168,255,0.25) 0%, rgba(18,168,255,0.0) 60%)',
  			'linear-brand': 'linear-gradient(90deg, #12a8ff 0%, #60a5fa 50%, #42c0ff 100%)'
  		},
		borderRadius: {
			lg: 'var(--radius)',
			md: 'calc(var(--radius) - 2px)',
			sm: 'calc(var(--radius) - 4px)'
		},
		animation: {
			'gradient': 'gradient 15s ease infinite',
			'float': 'float 20s ease-in-out infinite',
			'float-delayed': 'float-delayed 25s ease-in-out infinite',
			'pulse-slow': 'pulse-slow 8s ease-in-out infinite'
		},
		keyframes: {
			gradient: {
				'0%, 100%': { backgroundPosition: '0% 50%' },
				'50%': { backgroundPosition: '100% 50%' }
			},
			float: {
				'0%, 100%': { transform: 'translate(0, 0) scale(1)' },
				'33%': { transform: 'translate(30px, -30px) scale(1.1)' },
				'66%': { transform: 'translate(-20px, 20px) scale(0.9)' }
			},
			'float-delayed': {
				'0%, 100%': { transform: 'translate(0, 0) scale(1)' },
				'33%': { transform: 'translate(-30px, 30px) scale(0.9)' },
				'66%': { transform: 'translate(20px, -20px) scale(1.1)' }
			},
			'pulse-slow': {
				'0%, 100%': { transform: 'scale(1)', opacity: '0.3' },
				'50%': { transform: 'scale(1.1)', opacity: '0.5' }
			}
		}
	}
  },
  plugins: [require("tailwindcss-animate")]
};

export default config;
