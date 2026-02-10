export type ColorOption = { code: number; name: string }
export type StorageOption = { code: number; name: string }

export type ProductDetail = {
  id: string
  brand: string
  model: string
  price: string
  imgUrl: string
  cpu: string
  ram: string
  os: string
  displayResolution: string
  battery: string
  primaryCamera: string
  secondaryCamera: string
  dpiResolution: string
  weight: string
  options: {
    colors: ColorOption[]
    storages: StorageOption[]
  }
}
