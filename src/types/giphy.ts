// DTO (Data Transfer Object): la forma EXACTA en que Giphy responde.
// Solo tipamos los campos que usamos; Giphy envía muchos más.

export interface GiphyImage {
  url: string
  width: string // Giphy envía las medidas como texto
  height: string
  webp?: string
}

export interface GiphyGif {
  id: string
  title: string
  alt_text?: string
  images: {
    fixed_width: GiphyImage
    original: GiphyImage
  }
}

export interface GiphyPagination {
  total_count: number
  count: number
  offset: number
}

export interface GiphyMeta {
  status: number
  msg: string
  response_id: string
}

export interface GiphyResponse {
  data: GiphyGif[]
  pagination: GiphyPagination
  meta: GiphyMeta
}
