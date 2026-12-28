import { useEffect, useRef } from "react";
import "./certificate.css";

export function Certificate({ image, celebrate, onHome }: {
  image: string; celebrate: boolean; onHome: () => void;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const node = dialog.current!;
    node.showModal();
    node.scrollTop = 0;
    return () => node.close();
  }, []);
  return (
    <dialog className="diploma" ref={dialog} aria-labelledby="award-title" onCancel={onHome}>
      <div className={celebrate ? "award ceremony" : "award"}>
        <img src={image} alt="" />
        <article>
          <div className="award-brand">認字練功房</div>
          <h1 id="award-title">認字證書</h1>
          <strong>你做到了！</strong>
          <p><b>600</b> 課，你全都學完了！</p>
          <p>你學會了好多字，<br />現在，你可以自己看書了！</p>
          <strong>你真棒！</strong>
          <span className="award-medal" aria-hidden="true" />
        </article>
        <button className="btn" onClick={onHome}>回首頁</button>
      </div>
    </dialog>
  );
}
