import { Archivo, Inter, Space_Mono, Cairo } from 'next/font/google'
import './globals.css'
const head = Archivo({ subsets: ['latin'], weight: ['700', '800', '900'], variable: '--head' })
const body = Inter({ subsets: ['latin'], variable: '--body' })
const mono = Space_Mono({ subsets: ['latin'], weight: ['400', '700'], variable: '--mono' })
const ar = Cairo({ subsets: ['arabic', 'latin'], variable: '--ar' })

// Favicon : MBG + astérisque vert (SVG intégré, aucun fichier à ajouter)
const fav = "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'><rect x='3' y='3' width='58' height='58' rx='8' fill='#f3eee1' stroke='#151515' stroke-width='5'/><text x='9' y='46' textLength='46' lengthAdjust='spacingAndGlyphs' font-family='Arial Black,Arial,sans-serif' font-size='24' font-weight='900' fill='#151515'>MBG</text><g stroke='#3fbf6b' stroke-width='4' stroke-linecap='round'><path d='M48 9v14M41 12l14 8M55 12l-14 8'/></g></svg>"

export const metadata = {
  title: 'Maryem Ben Garfa — Software Engineer | Full-Stack & E-commerce Developer',
  description: 'Portfolio de Maryem Ben Garfa : développement full-stack, WordPress et e-commerce.',
  icons: { icon: 'data:image/svg+xml,' + encodeURIComponent(fav) },
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${head.variable} ${body.variable} ${mono.variable} ${ar.variable}`}>
        {children}
        <script
          defer
          src="https://static.cloudflareinsights.com/beacon.min.js"
          data-cf-beacon='{"token": "fcceba8dc3f54b389dc74f10c26d4594"}'
        />
      </body>
    </html>
  )
}