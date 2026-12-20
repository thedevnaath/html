import type { Locale } from './config';
import { DOC_GUIDES, type DocGuide } from '../lib/docs-content';

const DOC_TRANSLATIONS: Partial<
  Record<Exclude<Locale, 'en'>, Record<string, { title: string; metaTitle: string; metaDescription: string; summary: string; readTime: string; eyebrow: string }>>
> = {
  es: {
    'html-rendering-engine': {
      eyebrow: 'MOTOR DE RENDERIZADO',
      title: 'Cómo funciona el motor local de HTML y ZIP',
      metaTitle: 'Motor de renderizado HTML y ZIP — htmlbench',
      metaDescription: 'Aprende cómo htmlbench extrae archivos ZIP, resuelve rutas relativas de CSS/JS/imágenes y renderiza vistas aisladas en tu navegador.',
      summary: 'Cómo se empaquetan, resuelven, previsualizan y rasterizan archivos HTML y proyectos ZIP en tu navegador.',
      readTime: '4 min',
    },
    'video-and-animation-rendering': {
      eyebrow: 'MOTOR DE VÍDEO',
      title: 'Renderizado de animaciones HTML a MP4, WebM, GIF y APNG',
      metaTitle: 'Renderizado de vídeo y animación HTML — htmlbench',
      metaDescription: 'Captura animaciones CSS, SVG y Canvas fotograma a fotograma con reloj virtual y WebCodecs.',
      summary: 'Reloj virtual determinista, codificación WebCodecs, multiplexores y elección del formato ideal.',
      readTime: '5 min',
    },
    'document-and-data-formats': {
      eyebrow: 'REFERENCIA DE FORMATOS',
      title: 'Bibliotecas de conversión de documentos, imágenes y datos',
      metaTitle: 'Referencia de formatos y motores — htmlbench',
      metaDescription: 'Lista transparente de bibliotecas cliente que impulsan los 38 conversores de htmlbench.',
      summary: 'Qué biblioteca o analizador gestiona cada formato y notas de fidelidad para documentos complejos.',
      readTime: '4 min',
    },
    'privacy-and-local-processing': {
      eyebrow: 'PRIVACIDAD Y SEGURIDAD',
      title: 'Privacidad, arquitectura sin servidor y verificación offline',
      metaTitle: 'Guía de privacidad y uso local — htmlbench',
      metaDescription: 'Verifica que htmlbench procesa tus archivos al 100% en tu navegador sin subidas ni cookies de rastreo.',
      summary: 'Cómo el procesamiento estático en cliente protege documentos confidenciales en memoria.',
      readTime: '3 min',
    },
  },
  ja: {
    'html-rendering-engine': {
      eyebrow: 'レンダリングエンジン',
      title: 'ローカルHTML・ZIPレンダリングエンジンの仕組み',
      metaTitle: 'HTML・ZIPレンダリングエンジン解説 — htmlbench',
      metaDescription: 'ZIP展開、相対パス解決、Data URI埋め込み、サンドボックスiframe描画の仕組みを説明します。',
      summary: '単体HTMLやZIPプロジェクトをブラウザ内でバンドル・描画・画像化する手順。',
      readTime: '4分',
    },
    'video-and-animation-rendering': {
      eyebrow: '動画エンジン',
      title: 'HTMLアニメーションをMP4・WebM・GIF・APNGへ変換する仕組み',
      metaTitle: 'HTML動画・アニメーション変換解説 — htmlbench',
      metaDescription: '仮想クロックとWebCodecsによるフレーム単位の動画キャプチャ技術を解説します。',
      summary: '仮想クロック制御、WebCodecsエンコード、コンテナ結合、形式選びのポイント。',
      readTime: '5分',
    },
    'document-and-data-formats': {
      eyebrow: 'フォーマット一覧',
      title: '文書・画像・データ変換ライブラリリファレンス',
      metaTitle: '対応フォーマットとエンジン一覧 — htmlbench',
      metaDescription: '全38ツールが使用するクライアントサイドライブラリの一覧と注意点。',
      summary: '各形式を処理するライブラリと複雑な文書における再現性の補足。',
      readTime: '4分',
    },
    'privacy-and-local-processing': {
      eyebrow: 'プライバシーと安全性',
      title: 'サーバーレス設計とオフライン検証ガイド',
      metaTitle: 'プライバシーとローカル設計ガイド — htmlbench',
      metaDescription: 'DevToolsを使ってファイル送信がゼロであることを確認する手順。',
      summary: '機密ファイルを端末メモリ内に留める静的アーキテクチャの解説。',
      readTime: '3分',
    },
  },
  fr: {
    'html-rendering-engine': {
      eyebrow: 'MOTEUR DE RENDU',
      title: 'Fonctionnement du moteur HTML et ZIP local',
      metaTitle: 'Moteur de rendu HTML et ZIP — htmlbench',
      metaDescription: 'Comment htmlbench décompresse les ZIP, résout les chemins relatifs et affiche un aperçu isolé.',
      summary: 'Assemblage, résolution d’actifs, aperçu isolé et capture dans le navigateur.',
      readTime: '4 min',
    },
    'video-and-animation-rendering': {
      eyebrow: 'MOTEUR VIDÉO',
      title: 'Exporter des animations HTML en MP4, WebM, GIF et APNG',
      metaTitle: 'Rendu vidéo et animation HTML — htmlbench',
      metaDescription: 'Horloge virtuelle déterministe et WebCodecs pour des exports vidéo sans pertes d’images.',
      summary: 'Contrôle d’horloge virtuelle, encodage WebCodecs et choix du bon format.',
      readTime: '5 min',
    },
    'document-and-data-formats': {
      eyebrow: 'RÉFÉRENCE FORMATS',
      title: 'Bibliothèques de conversion de documents, images et données',
      metaTitle: 'Référence des formats et moteurs — htmlbench',
      metaDescription: 'Vue transparente des moteurs clients utilisés par les 38 outils htmlbench.',
      summary: 'Quelle bibliothèque gère chaque format et ses limites de fidélité.',
      readTime: '4 min',
    },
    'privacy-and-local-processing': {
      eyebrow: 'CONFIDENTIALITÉ',
      title: 'Architecture sans serveur et vérification hors ligne',
      metaTitle: 'Guide de confidentialité locale — htmlbench',
      metaDescription: 'Vérifiez avec DevTools que vos fichiers ne quittent jamais votre navigateur.',
      summary: 'Comment l’exécution statique garde vos fichiers en mémoire locale.',
      readTime: '3 min',
    },
  },
  de: {
    'html-rendering-engine': {
      eyebrow: 'RENDERING-ENGINE',
      title: 'Wie die lokale HTML- & ZIP-Rendering-Engine funktioniert',
      metaTitle: 'HTML- & ZIP-Rendering-Engine Doku — htmlbench',
      metaDescription: 'So entpackt htmlbench ZIP-Archive, löst relative Pfade auf und rendert isolierte Vorschauen.',
      summary: 'Bündelung, Asset-Auflösung, isolierte Vorschau und Rasterung direkt im Browser.',
      readTime: '4 Min.',
    },
    'video-and-animation-rendering': {
      eyebrow: 'VIDEO-ENGINE',
      title: 'HTML-Animationen als MP4, WebM, GIF und APNG rendern',
      metaTitle: 'HTML-Video- & Animations-Rendering Doku — htmlbench',
      metaDescription: 'Deterministische virtuelle Uhr und WebCodecs für framegenaue Videoexporte.',
      summary: 'Virtuelle Uhr, WebCodecs-Encoding, Muxer und Formatwahl.',
      readTime: '5 Min.',
    },
    'document-and-data-formats': {
      eyebrow: 'FORMAT-REFERENZ',
      title: 'Unterstützte Dokument-, Bild- und Datenbibliotheken',
      metaTitle: 'Format- & Engine-Referenz — htmlbench',
      metaDescription: 'Transparente Übersicht aller clientseitigen Parser und Encoder der 38 Tools.',
      summary: 'Welche Bibliothek jedes Format verarbeitet und welche Grenzen gelten.',
      readTime: '4 Min.',
    },
    'privacy-and-local-processing': {
      eyebrow: 'DATENSCHUTZ',
      title: 'Zero-Server-Architektur und Offline-Verifizierung',
      metaTitle: 'Datenschutz- & Lokalitäts-Guide — htmlbench',
      metaDescription: 'Überprüfen Sie per DevTools, dass keine Dateien hochgeladen werden.',
      summary: 'Warum vertrauliche Dateien den Arbeitsspeicher Ihres Geräts nie verlassen.',
      readTime: '3 Min.',
    },
  },
  pt: {
    'html-rendering-engine': {
      eyebrow: 'MOTOR DE RENDERIZAÇÃO',
      title: 'Como funciona o motor local de HTML e ZIP',
      metaTitle: 'Motor de renderização HTML e ZIP — htmlbench',
      metaDescription: 'Veja como o htmlbench extrai ZIPs, resolve caminhos relativos e exibe prévias isoladas.',
      summary: 'Empacotamento, resolução de ativos, prévia isolada e captura no navegador.',
      readTime: '4 min',
    },
    'video-and-animation-rendering': {
      eyebrow: 'MOTOR DE VÍDEO',
      title: 'Renderização de animações HTML para MP4, WebM, GIF e APNG',
      metaTitle: 'Renderização de vídeo e animação HTML — htmlbench',
      metaDescription: 'Relógio virtual determinístico e WebCodecs para exportar vídeos quadro a quadro.',
      summary: 'Controle de relógio virtual, codificação WebCodecs e escolha do formato.',
      readTime: '5 min',
    },
    'document-and-data-formats': {
      eyebrow: 'REFERÊNCIA',
      title: 'Bibliotecas de conversão de documentos, imagens e dados',
      metaTitle: 'Referência de formatos e motores — htmlbench',
      metaDescription: 'Lista transparente das bibliotecas client-side por trás dos 38 conversores.',
      summary: 'Qual biblioteca processa cada formato e notas de fidelidade.',
      readTime: '4 min',
    },
    'privacy-and-local-processing': {
      eyebrow: 'PRIVACIDADE',
      title: 'Arquitetura sem servidor e verificação offline',
      metaTitle: 'Guia de privacidade e uso local — htmlbench',
      metaDescription: 'Confirme no DevTools que nenhum arquivo é enviado a servidores.',
      summary: 'Como a execução estática protege seus arquivos na memória local.',
      readTime: '3 min',
    },
  },
  ko: {
    'html-rendering-engine': {
      eyebrow: '렌더링 엔진',
      title: '로컬 HTML 및 ZIP 렌더링 엔진 작동 방식',
      metaTitle: 'HTML·ZIP 렌더링 엔진 문서 — htmlbench',
      metaDescription: 'ZIP 압축 해제, 상대 경로 해석, Data URI 인라인 처리 및 격리 미리보기 구조.',
      summary: '단일 HTML과 다중 에셋 ZIP을 브라우저 안에서 번들·렌더링하는 과정.',
      readTime: '4분',
    },
    'video-and-animation-rendering': {
      eyebrow: '비디오 엔진',
      title: 'HTML 애니메이션을 MP4, WebM, GIF, APNG로 렌더링하기',
      metaTitle: 'HTML 동영상·애니메이션 렌더링 문서 — htmlbench',
      metaDescription: '가상 시계와 WebCodecs 기반의 프레임 단위 동영상 캡처 기술.',
      summary: '가상 시계, WebCodecs 인코딩, 컨테이너 먹서, 형식 선택 기준.',
      readTime: '5분',
    },
    'document-and-data-formats': {
      eyebrow: '형식 레퍼런스',
      title: '문서·이미지·데이터 변환 라이브러리 안내',
      metaTitle: '지원 형식 및 엔진 레퍼런스 — htmlbench',
      metaDescription: '38개 변환 도구에서 사용하는 클라이언트 라이브러리 목록.',
      summary: '각 형식을 처리하는 라이브러리와 변환 정확도 안내.',
      readTime: '4분',
    },
    'privacy-and-local-processing': {
      eyebrow: '개인정보 보호',
      title: '서버리스 구조 및 오프라인 검증 가이드',
      metaTitle: '개인정보 보호 및 로컬 구조 가이드 — htmlbench',
      metaDescription: 'DevTools에서 파일 업로드가 전혀 없음을 직접 검증하는 방법.',
      summary: '정적 실행 구조로 민감한 파일을 기기 메모리에만 보관하는 원리.',
      readTime: '3분',
    },
  },
  it: {
    'html-rendering-engine': {
      eyebrow: 'MOTORE DI RENDERING',
      title: 'Come funziona il motore locale HTML e ZIP',
      metaTitle: 'Motore di rendering HTML e ZIP — htmlbench',
      metaDescription: 'Scopri come htmlbench estrae i ZIP, risolve i percorsi relativi e mostra anteprime isolate.',
      summary: 'Bundling, risoluzione asset, anteprima sandbox e cattura nel browser.',
      readTime: '4 min',
    },
    'video-and-animation-rendering': {
      eyebrow: 'MOTORE VIDEO',
      title: 'Rendering di animazioni HTML in MP4, WebM, GIF e APNG',
      metaTitle: 'Rendering video e animazioni HTML — htmlbench',
      metaDescription: 'Clock virtuale deterministico e WebCodecs per esportazioni video precise.',
      summary: 'Clock virtuale, codifica WebCodecs e scelta del formato.',
      readTime: '5 min',
    },
    'document-and-data-formats': {
      eyebrow: 'RIFERIMENTO FORMATI',
      title: 'Librerie di conversione per documenti, immagini e dati',
      metaTitle: 'Riferimento formati e motori — htmlbench',
      metaDescription: 'Panoramica trasparente delle librerie client-side dei 38 convertitori.',
      summary: 'Quale libreria gestisce ciascun formato e note sulla fedeltà.',
      readTime: '4 min',
    },
    'privacy-and-local-processing': {
      eyebrow: 'PRIVACY',
      title: 'Architettura senza server e verifica offline',
      metaTitle: 'Guida privacy e uso locale — htmlbench',
      metaDescription: 'Verifica nei DevTools che i file non vengano mai trasmessi.',
      summary: 'Come l’esecuzione statica mantiene i file nella memoria locale.',
      readTime: '3 min',
    },
  },
};

export function getLocalizedDocGuides(locale: Locale): DocGuide[] {
  if (locale === 'en') return DOC_GUIDES;
  const overrides = DOC_TRANSLATIONS[locale];
  if (!overrides) return DOC_GUIDES;
  return DOC_GUIDES.map((g) => {
    const o = overrides[g.slug];
    return o ? { ...g, ...o } : g;
  });
}

