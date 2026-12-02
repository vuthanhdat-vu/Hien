// Face centers measured on the original Mai Hiên photos, as fractions of image width and height.
const facePositions: Record<string, readonly [number, number, number?] | undefined> = {
  '1796182770974': [0.675, 0.667, 0.55],
  '1796182772347': [0.521, 0.691, 0.76],
  '1796182773852': [0.557, 0.403],
  '1796182775420': [0.38, 0.479],
  '1796182776845': [0.505, 0.639],
  '1796182778014': [0.503, 0.371],
  '1796182779307': [0.497, 0.325],
  '1796182780603': [0.513, 0.625, 0.8],
  '1796182784881': [0.503, 0.689, 0.8],
  '1796182786221': [0.636, 0.632, 0.7],
  '1796182787958': [0.521, 0.44],
  '1796182789069': [0.444, 0.639, 0.82],
  '1796182790638': [0.31, 0.618],
  '1796182792046': [0.449, 0.45],
  '1796182793519': [0.444, 0.432],
  '1796182794873': [0.55, 0.193],
  '1796182833148': [0.401, 0.425],
  '1796182833157': [0.428, 0.468],
  '1796182833165': [0.535, 0.386],
  '1796182833175': [0.459, 0.366],
};

export function getPhotoCrop(imageUrl: string, width: number, height: number) {
  const photoId = imageUrl.match(/(?:^|\/)(\d+)_/)?.[1];
  const focus = photoId ? facePositions[photoId] : undefined;
  const [x, y, scale = 1] = focus ?? [0.5, 0.5, 1];
  const aspect = 4 / 3;
  const cropWidth = Math.min(
    Math.min(width, height * aspect) * scale,
    2 * Math.min(x, 1 - x) * width,
    2 * Math.min(y, 1 - y) * height * aspect,
  );
  const cropHeight = cropWidth / aspect;

  return {
    x: x * width - cropWidth / 2,
    y: y * height - cropHeight / 2,
    width: cropWidth,
    height: cropHeight,
  };
}
