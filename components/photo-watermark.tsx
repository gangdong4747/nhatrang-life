export function PhotoWatermark() {
  return (
    <span className="photo-watermark" aria-hidden="true">
      <img
        className="photo-watermark-mark"
        src="/nhatrang-watermark.svg"
        width="44"
        height="44"
        alt=""
      />
      <span>나트랑 라이프</span>
    </span>
  );
}
