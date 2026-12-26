import Link from 'next/link';
import { editorProfile } from '@/lib/editor-profile';

export function EditorIntroduction() {
  return (
    <section className="section" id="nara-note" aria-labelledby="nara-note-title">
      <div className="container">
        <div className="editor-band">
          <div className="editor-head">
            <img
              src="/nhatrang-mark.svg"
              width="52"
              height="52"
              alt=""
              aria-hidden="true"
            />
            <div>
              <p className="eyebrow">LOCAL RESIDENT NOTE</p>
              <h2 id="nara-note-title">나라팀장의 나트랑 현지 노트</h2>
              <p className="editor-meta">
                {editorProfile.residenceLabel} · 나트랑 시내·깜란 현지 안내
              </p>
            </div>
          </div>

          <div className="editor-copy">
            <p className="editor-lead">{editorProfile.introduction}</p>
            <p>{editorProfile.dailyLife}</p>
          </div>

          <ul className="editor-areas" aria-label="주요 활동 권역">
            {editorProfile.activityAreas.map(area => (
              <li key={area}>{area}</li>
            ))}
          </ul>

          <div className="editor-principles">
            {editorProfile.principles.map(item => (
              <div key={item.title} className="editor-principle">
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </div>
            ))}
          </div>

          <div className="editor-links">
            <Link href="/karaoke" prefetch={false} className="pill">
              나트랑 가라오케 보기
            </Link>
            <Link href="/massage" prefetch={false} className="pill">
              나트랑 마사지 보기
            </Link>
            <Link href="/casino" prefetch={false} className="pill">
              나트랑 카지노 보기
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
