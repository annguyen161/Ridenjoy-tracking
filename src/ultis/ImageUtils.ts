export const getInfoImage = (uri: string) => {
  return {
    w: Number(uri.split(';')?.[1]?.split('x')?.[0]),
    h: Number(uri?.split(';')?.[1]?.split('x')?.[1]?.split('.')?.[0]),
    uri: uri,
  }
}
