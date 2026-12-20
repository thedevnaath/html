import type { Locale } from './config';
import type { ConverterDefinition } from '../lib/types';
import { CONVERTER_CONTENT, type ConverterPageContent } from '../lib/converter-content';
import { localizePath } from './config';

// Format localized display name for any converter, e.g. "HTML a PDF", "HTMLからPDFへ", "HTML en PDF"
export function getLocalizedConverterName(converter: ConverterDefinition, locale: Locale): string {
  const src = converter.sourceLabel;
  const tgt = converter.targetLabel;
  switch (locale) {
    case 'es':
      return `${src} a ${tgt}`;
    case 'ja':
      return `${src}から${tgt}へ`;
    case 'fr':
      return `${src} en ${tgt}`;
    case 'de':
      return `${src} in ${tgt}`;
    case 'pt':
      return `${src} para ${tgt}`;
    case 'ko':
      return `${src} → ${tgt}`;
    case 'it':
      return `${src} in ${tgt}`;
    default:
      return converter.name;
  }
}

interface LocalizedTemplates {
  metaTitle: (name: string) => string;
  metaDescHtmlTo: (src: string, tgt: string) => string;
  metaDescToHtml: (src: string) => string;
  cardDescHtmlTo: (tgt: string, zip: boolean) => string;
  cardDescToHtml: (src: string) => string;
  overviewHtmlTo: (tgt: string, cat: string) => string;
  overviewToHtml: (src: string, cat: string) => string;
  stepsHtmlTo: (tgt: string) => string[];
  stepsToHtml: (src: string) => string[];
  notesVideo: string[];
  notesImage: string[];
  notesDocTo: (tgt: string) => string[];
  notesFromDoc: (src: string) => string[];
  notesData: (src: string) => string[];
  docLinkLabels: {
    render: string;
    video: string;
    formats: string;
  };
  faqPrivacyQ: string;
  faqPrivacyA: string;
  faqZipQ: string;
  faqZipA: string;
  faqVideoQ: string;
  faqVideoA: string;
  faqOfflineQ: string;
  faqOfflineA: string;
}

const TEMPLATES: Record<Exclude<Locale, 'en'>, LocalizedTemplates> = {
  es: {
    metaTitle: (n) => `Conversor ${n} local y gratis — htmlbench`,
    metaDescHtmlTo: (s, t) =>
      `Convierte archivos ${s} o proyectos ZIP a ${t} directamente en tu navegador sin subir archivos a ningún servidor.`,
    metaDescToHtml: (s) =>
      `Convierte archivos ${s} a HTML limpio y autónomo localmente en tu navegador con cero subidas al servidor.`,
    cardDescHtmlTo: (t, z) =>
      z ? `Convierte HTML o proyectos ZIP en ${t} localmente en tu navegador.` : `Exporta archivos HTML a ${t} de forma local.`,
    cardDescToHtml: (s) => `Transforma archivos ${s} en documentos HTML portátiles con recursos incrustados.`,
    overviewHtmlTo: (t) =>
      `Convierte archivos HTML o proyectos ZIP completos en ${t} sin enviar tus documentos a servidores externos. Todo se procesa localmente en la memoria del navegador.`,
    overviewToHtml: (s) =>
      `Transforma archivos ${s} en HTML limpio, portable y listo para abrir sin conexión. Los recursos locales se incrustan automáticamente.`,
    stepsHtmlTo: (t) => [
      'Arrastra un archivo `.html` o un proyecto `.zip` (con CSS, JS, imágenes y fuentes) a la zona de carga.',
      'Comprueba en la vista previa aislada que los estilos y recursos se han resuelto correctamente.',
      `Ajusta las opciones relevantes para ${t} en el panel lateral.`,
      `Pulsa Convertir a ${t} y descarga el archivo generado directamente.`,
    ],
    stepsToHtml: (s) => [
      `Arrastra o selecciona tu archivo \`${s}\` en la zona de carga.`,
      'Configura las opciones de salida en el panel de ajustes.',
      'Pulsa Convertir a HTML y revisa tanto la vista Renderizada como el Código fuente.',
      'Descarga el archivo `.html` o copia el código al portapapeles.',
    ],
    notesVideo: [
      'El reloj virtual pausa animaciones CSS/Web y SVG SMIL para evitar fotogramas perdidos.',
      'Puedes pausar, reanudar o cancelar el renderizado en cualquier momento.',
      'MP4 requiere WebCodecs H.264; si no está disponible, usa WebM o GIF.',
    ],
    notesImage: [
      'Para conservar fuentes e imágenes externas afectadas por CORS, inclúyelas dentro de un archivo `.zip`.',
      'La captura de página completa tiene un límite seguro de 16.000 px de altura.',
    ],
    notesDocTo: (t) => [
      `El archivo ${t} se genera en la memoria local mediante motores cliente especializados.`,
      'No se envía ningún contenido a APIs ni renderizadores en la nube.',
    ],
    notesFromDoc: (s) => [
      `El archivo ${s} se analiza localmente sin salir de tu navegador.`,
      'Las imágenes y hojas de estilo compatibles se incrustan para que el HTML funcione sin conexión.',
    ],
    notesData: (s) => [
      `El analizador de ${s} genera vistas limpias con elementos nativos \`<details>\` que no requieren JavaScript.`,
      'Los errores de sintaxis se muestran al instante sin enviar datos a servidores.',
    ],
    docLinkLabels: {
      render: 'Guía del motor HTML y ZIP',
      video: 'Guía de vídeo con reloj virtual',
      formats: 'Referencia de formatos y motores',
    },
    faqPrivacyQ: '¿Se sube este archivo a algún servidor?',
    faqPrivacyA: 'No. Toda la conversión ocurre localmente dentro de esta pestaña del navegador usando memoria RAM.',
    faqZipQ: '¿Admite proyectos ZIP con CSS, JS e imágenes?',
    faqZipA: 'Sí. Sube un `.zip` y htmlbench localizará `index.html` e incrustará automáticamente las rutas relativas.',
    faqVideoQ: '¿Qué ocurre si mi navegador no admite MP4 con WebCodecs?',
    faqVideoA: 'htmlbench comprueba el soporte real antes de codificar y te sugiere WebM, GIF o APNG si falta H.264.',
    faqOfflineQ: '¿Funciona sin conexión tras la primera carga?',
    faqOfflineA: 'Sí. Una vez cargado el módulo JavaScript del conversor, puedes seguir convirtiendo sin conexión.',
  },
  ja: {
    metaTitle: (n) => `${n} 無料ローカル変換 — htmlbench`,
    metaDescHtmlTo: (s, t) =>
      `${s}ファイルやZIPプロジェクトをサーバー送信なしでブラウザ内だけで${t}へローカル変換します。`,
    metaDescToHtml: (s) =>
      `${s}ファイルを外部送信なしでクリーンな単一HTMLドキュメントへローカル変換します。`,
    cardDescHtmlTo: (t, z) =>
      z ? `HTMLまたはZIPプロジェクトをブラウザ内で${t}へ変換します。` : `HTMLをローカルで${t}へ書き出します。`,
    cardDescToHtml: (s) => `${s}ファイルをローカル資産埋め込み済みのHTMLへ変換します。`,
    overviewHtmlTo: (t) =>
      `機密文書をクラウドへ送信することなく、単体HTMLまたはZIPプロジェクト一式をブラウザ内だけで${t}に変換できます。`,
    overviewToHtml: (s) =>
      `${s}ファイルをオフラインでも閲覧できるクリーンで持ち運びやすいHTMLへローカル変換します。`,
    stepsHtmlTo: (t) => [
      '`.html`ファイル、またはCSS・JS・画像・フォントを含む`.zip`プロジェクトをドロップします。',
      '隔離プレビューでスタイルやアセットが正しく表示されているか確認します。',
      `右側の設定パネルで${t}用の出力オプションを調整します。`,
      `${t}に変換をクリックし、完了後にダウンロードします。`,
    ],
    stepsToHtml: (s) => [
      `\`${s}\`ファイルをドロップまたは選択します。`,
      '必要に応じて右側の出力設定を調整します。',
      'HTMLに変換をクリックし、「描画」または「ソース」タブで確認します。',
      '`.html`ファイルをダウンロードするかクリップボードにコピーします。',
    ],
    notesVideo: [
      '仮想クロックがCSS/WebアニメーションとSVG SMILを停止し、コマ落ちを防ぎます。',
      'レンダリング中はいつでも一時停止・再開・キャンセルできます。',
      'MP4はWebCodecs H.264が必要です。非対応ブラウザではWebMまたはGIFをご利用ください。',
    ],
    notesImage: [
      '外部CDNフォントや画像がCORSで描画できない場合は、`.zip`に同梱してください。',
      'フルページキャプチャはメモリ保護のため高さ16,000pxが上限です。',
    ],
    notesDocTo: (t) => [
      `${t}ファイルは専用のクライアントサイドエンジンでメモリ上に直接生成されます。`,
      'クラウドレンダラーや外部APIへの送信は一切ありません。',
    ],
    notesFromDoc: (s) => [
      `${s}ファイルはブラウザ内で直接解析され、外部に送信されません。`,
      '対応する画像やスタイルは埋め込み形式で出力され、オフラインでも閲覧できます。',
    ],
    notesData: (s) => [
      `${s}データをJavaScript不要の\`<details>\`ツリーやテーブル、整形ソースとして出力します。`,
      '構文エラーがある場合はサーバーへ送信せずその場で通知します。',
    ],
    docLinkLabels: {
      render: 'HTML・ZIPレンダリングエンジンの詳細',
      video: '仮想クロック動画描画の解説',
      formats: '対応フォーマットとエンジン一覧',
    },
    faqPrivacyQ: 'ファイルはサーバーに送信されますか？',
    faqPrivacyA: 'いいえ。変換処理はすべてお使いのブラウザのメモリ内でローカル実行されます。',
    faqZipQ: 'CSS・JS・画像を含むZIPプロジェクトに対応していますか？',
    faqZipA: 'はい。`.zip`をそのままアップロードすると`index.html`を検出し、相対パスをData URIとして解決します。',
    faqVideoQ: 'MP4が非対応と表示された場合はどうすればよいですか？',
    faqVideoA: 'WebCodecs H.264非対応環境では偽装ファイルを生成せず、WebM・GIF・APNGへの切り替えを案内します。',
    faqOfflineQ: '読み込み後はオフラインで使えますか？',
    faqOfflineA: 'はい。変換エンジンのJavaScriptが読み込まれた後は、オフラインでも動作します。',
  },
  fr: {
    metaTitle: (n) => `Convertisseur ${n} local et gratuit — htmlbench`,
    metaDescHtmlTo: (s, t) =>
      `Convertissez des fichiers ${s} ou des projets ZIP en ${t} localement dans votre navigateur sans upload serveur.`,
    metaDescToHtml: (s) =>
      `Convertissez des fichiers ${s} en HTML propre et autonome directement dans votre navigateur sans envoi serveur.`,
    cardDescHtmlTo: (t, z) =>
      z ? `Convertissez du HTML ou un projet ZIP en ${t} localement.` : `Exportez du HTML vers ${t} en local.`,
    cardDescToHtml: (s) => `Transformez vos fichiers ${s} en HTML autonome avec ressources intégrées.`,
    overviewHtmlTo: (t) =>
      `Convertissez vos fichiers HTML ou projets ZIP en ${t} directement dans votre navigateur, sans envoyer vos documents sur un serveur distant.`,
    overviewToHtml: (s) =>
      `Convertissez vos fichiers ${s} en HTML propre, lisible et fonctionnel hors ligne.`,
    stepsHtmlTo: (t) => [
      'Déposez un fichier `.html` ou un projet `.zip` (avec CSS, JS, images et polices).',
      'Vérifiez le rendu dans l’aperçu isolé.',
      `Ajustez les paramètres ${t} dans le panneau latéral.`,
      `Cliquez sur Convertir en ${t} puis téléchargez le résultat.`,
    ],
    stepsToHtml: (s) => [
      `Déposez ou sélectionnez votre fichier \`${s}\`.`,
      'Configurez les options de sortie dans la colonne de droite.',
      'Cliquez sur Convertir en HTML et vérifiez les onglets Rendu et Source.',
      'Téléchargez le fichier `.html` ou copiez le code.',
    ],
    notesVideo: [
      'L’horloge virtuelle met en pause les animations CSS/Web et SVG SMIL pour un rendu fluide.',
      'Vous pouvez mettre en pause, reprendre ou annuler le rendu à tout moment.',
      'MP4 nécessite WebCodecs H.264 ; sinon utilisez WebM ou GIF.',
    ],
    notesImage: [
      'Incluez vos polices et images dans un `.zip` pour éviter les blocages CORS.',
      'La capture pleine page est limitée à 16 000 px de hauteur pour préserver la mémoire.',
    ],
    notesDocTo: (t) => [
      `Le fichier ${t} est généré directement en mémoire locale dans votre onglet.`,
      'Aucun contenu n’est transmis à un serveur tiers.',
    ],
    notesFromDoc: (s) => [
      `Le fichier ${s} est analysé localement sans quitter votre appareil.`,
      'Les images prises en charge sont intégrées en data URI.',
    ],
    notesData: (s) => [
      `Les données ${s} produisent des vues \`<details>\` interactives sans JavaScript.`,
      'Les erreurs de syntaxe sont signalées immédiatement en local.',
    ],
    docLinkLabels: {
      render: 'Guide du moteur HTML et ZIP',
      video: 'Guide de rendu vidéo virtuel',
      formats: 'Référence des formats et moteurs',
    },
    faqPrivacyQ: 'Ce fichier est-il envoyé vers un serveur ?',
    faqPrivacyA: 'Non. Toute la conversion est exécutée localement dans la mémoire de votre navigateur.',
    faqZipQ: 'Les projets ZIP avec CSS, JS et images sont-ils pris en charge ?',
    faqZipA: 'Oui. Déposez un `.zip` : htmlbench trouve `index.html` et intègre automatiquement les chemins relatifs.',
    faqVideoQ: 'Que faire si WebCodecs H.264 n’est pas disponible ?',
    faqVideoA: 'htmlbench détecte le support réel et recommande WebM, GIF ou APNG au lieu de générer un faux MP4.',
    faqOfflineQ: 'Cela fonctionne-t-il hors ligne ?',
    faqOfflineA: 'Oui, une fois le module JavaScript de l’outil chargé dans le navigateur.',
  },
  de: {
    metaTitle: (n) => `${n} Konverter (lokal & kostenlos) — htmlbench`,
    metaDescHtmlTo: (s, t) =>
      `Konvertieren Sie ${s}-Dateien oder ZIP-Projekte lokal im Browser in ${t} – komplett ohne Server-Upload.`,
    metaDescToHtml: (s) =>
      `Konvertieren Sie ${s}-Dateien lokal im Browser in sauberes, eigenständiges HTML ohne Upload.`,
    cardDescHtmlTo: (t, z) =>
      z ? `HTML oder ZIP-Projekte lokal in ${t} umwandeln.` : `HTML lokal als ${t} exportieren.`,
    cardDescToHtml: (s) => `${s}-Dateien in portables HTML mit eingebetteten Assets umwandeln.`,
    overviewHtmlTo: (t) =>
      `Konvertieren Sie einzelne HTML-Dateien oder komplette ZIP-Projekte direkt im Browser in ${t} – ohne vertrauliche Inhalte hochzuladen.`,
    overviewToHtml: (s) =>
      `Verwandeln Sie ${s}-Dateien in sauberes, offline nutzbares HTML mit lokal eingebetteten Medien.`,
    stepsHtmlTo: (t) => [
      'Legen Sie eine `.html`-Datei oder ein `.zip`-Projekt (mit CSS, JS, Bildern und Schriften) ab.',
      'Prüfen Sie in der isolierten Vorschau, ob alle Assets korrekt geladen wurden.',
      `Wählen Sie die gewünschten ${t}-Optionen in der rechten Seitenleiste.`,
      `Klicken Sie auf In ${t} konvertieren und laden Sie das Ergebnis herunter.`,
    ],
    stepsToHtml: (s) => [
      `Wählen Sie Ihre \`${s}\`-Datei aus oder ziehen Sie sie in das Feld.`,
      'Passen Sie die Ausgabeoptionen rechts an.',
      'Starten Sie die Konvertierung und prüfen Sie die Tabs Gerendert und Quellcode.',
      'Laden Sie die `.html`-Datei herunter oder kopieren Sie den Text.',
    ],
    notesVideo: [
      'Die virtuelle Uhr pausiert CSS/Web-Animationen und SVG-SMIL für framegenaue Ergebnisse.',
      'Lange Rendervorgänge lassen sich pausieren, fortsetzen oder abbrechen.',
      'MP4 benötigt WebCodecs H.264 – alternativ stehen WebM, GIF und APNG bereit.',
    ],
    notesImage: [
      'Packen Sie externe Schriften oder Bilder in ein `.zip`, um CORS-Probleme zu vermeiden.',
      'Vollseiten-Aufnahmen sind auf 16.000 px Höhe begrenzt.',
    ],
    notesDocTo: (t) => [
      `Die ${t}-Ausgabe wird direkt im lokalen Arbeitsspeicher erzeugt.`,
      'Keine Cloud-Rendering-APIs oder externen Speicher.',
    ],
    notesFromDoc: (s) => [
      `Die ${s}-Datei wird vollständig lokal in Ihrem Browser analysiert.`,
      'Unterstützte Bilder werden als Data-URIs eingebettet.',
    ],
    notesData: (s) => [
      `Aus ${s} entstehen aufklappbare \`<details>\`-Ansichten, die auch ohne JavaScript funktionieren.`,
      'Syntaxfehler werden direkt lokal angezeigt.',
    ],
    docLinkLabels: {
      render: 'Doku zur HTML- & ZIP-Engine',
      video: 'Doku zum Video-Rendering',
      formats: 'Format- & Engine-Referenz',
    },
    faqPrivacyQ: 'Wird meine Datei auf einen Server hochgeladen?',
    faqPrivacyA: 'Nein. Jeder Schritt läuft lokal im Arbeitsspeicher dieses Browser-Tabs.',
    faqZipQ: 'Werden ZIP-Projekte mit CSS, JS und Bildern unterstützt?',
    faqZipA: 'Ja. htmlbench erkennt `index.html` und löst relative Pfade lokal als Data-URIs auf.',
    faqVideoQ: 'Was passiert, wenn mein Browser kein H.264 WebCodecs unterstützt?',
    faqVideoA: 'htmlbench meldet das ehrlich und empfiehlt WebM, GIF oder APNG statt einer fehlerhaften Datei.',
    faqOfflineQ: 'Funktioniert das Tool offline?',
    faqOfflineA: 'Ja, sobald das JavaScript-Modul des Konverters geladen wurde.',
  },
  pt: {
    metaTitle: (n) => `Conversor ${n} local e grátis — htmlbench`,
    metaDescHtmlTo: (s, t) =>
      `Converta arquivos ${s} ou projetos ZIP para ${t} localmente no navegador sem enviar arquivos ao servidor.`,
    metaDescToHtml: (s) =>
      `Converta arquivos ${s} em HTML limpo e portátil diretamente no navegador sem uploads.`,
    cardDescHtmlTo: (t, z) =>
      z ? `Converta HTML ou projetos ZIP para ${t} localmente.` : `Exporte arquivos HTML para ${t} localmente.`,
    cardDescToHtml: (s) => `Transforme arquivos ${s} em HTML portátil com recursos incorporados.`,
    overviewHtmlTo: (t) =>
      `Exporte HTML ou projetos ZIP completos para ${t} direto no navegador, sem enviar documentos confidenciais para a nuvem.`,
    overviewToHtml: (s) =>
      `Transforme arquivos ${s} em documentos HTML limpos e prontos para abrir offline.`,
    stepsHtmlTo: (t) => [
      'Solte um arquivo `.html` ou projeto `.zip` (com CSS, JS, imagens e fontes).',
      'Confira a prévia isolada para garantir que todos os recursos carregaram.',
      `Ajuste as opções de ${t} no painel lateral.`,
      `Clique em Converter para ${t} e baixe o resultado.`,
    ],
    stepsToHtml: (s) => [
      `Solte ou selecione seu arquivo \`${s}\`.`,
      'Configure as opções de saída na barra lateral.',
      'Clique em Converter para HTML e revise as abas Renderizado e Código.',
      'Baixe o `.html` ou copie o texto.',
    ],
    notesVideo: [
      'O relógio virtual pausa animações CSS/Web e SVG SMIL para evitar perda de quadros.',
      'Você pode pausar, retomar ou cancelar a renderização a qualquer momento.',
      'MP4 requer WebCodecs H.264; caso contrário, use WebM ou GIF.',
    ],
    notesImage: [
      'Inclua fontes e imagens externas dentro de um `.zip` para evitar bloqueios de CORS.',
      'Capturas de página inteira têm limite de 16.000 px de altura.',
    ],
    notesDocTo: (t) => [
      `O arquivo ${t} é criado diretamente na memória local do navegador.`,
      'Nenhum dado é enviado a servidores externos.',
    ],
    notesFromDoc: (s) => [
      `O arquivo ${s} é processado localmente no seu dispositivo.`,
      'Imagens suportadas são embutidas como data URIs.',
    ],
    notesData: (s) => [
      `Os dados ${s} geram árvores \`<details>\` interativas sem depender de JavaScript.`,
      'Erros de sintaxe aparecem imediatamente no navegador.',
    ],
    docLinkLabels: {
      render: 'Guia do motor HTML e ZIP',
      video: 'Guia de renderização de vídeo',
      formats: 'Referência de formatos e motores',
    },
    faqPrivacyQ: 'Este arquivo é enviado para algum servidor?',
    faqPrivacyA: 'Não. Toda a conversão acontece localmente na memória RAM do navegador.',
    faqZipQ: 'Aceita projetos ZIP com CSS, JS e imagens?',
    faqZipA: 'Sim. O htmlbench encontra `index.html` e embute caminhos relativos como data URIs.',
    faqVideoQ: 'E se meu navegador não suportar H.264 WebCodecs?',
    faqVideoA: 'O htmlbench verifica o suporte real e sugere WebM, GIF ou APNG em vez de falsificar o arquivo.',
    faqOfflineQ: 'Funciona offline após carregar?',
    faqOfflineA: 'Sim. Depois que o módulo JS do conversor estiver carregado, você pode converter sem internet.',
  },
  ko: {
    metaTitle: (n) => `${n} 무료 로컬 변환기 — htmlbench`,
    metaDescHtmlTo: (s, t) =>
      `${s} 파일이나 ZIP 프로젝트를 서버 업로드 없이 브라우저에서 ${t}로 로컬 변환합니다.`,
    metaDescToHtml: (s) =>
      `${s} 파일을 외부 전송 없이 깔끔한 독립형 HTML 문서로 로컬 변환합니다.`,
    cardDescHtmlTo: (t, z) =>
      z ? `HTML 또는 ZIP 프로젝트를 브라우저에서 ${t}로 변환합니다.` : `HTML을 로컬에서 ${t}로 내보냅니다.`,
    cardDescToHtml: (s) => `${s} 파일을 리소스가 포함된 휴대용 HTML로 변환합니다.`,
    overviewHtmlTo: (t) =>
      `민감한 문서를 클라우드에 올리지 않고 단일 HTML 또는 ZIP 프로젝트를 브라우저 안에서 ${t}로 변환합니다.`,
    overviewToHtml: (s) =>
      `${s} 파일을 오프라인에서도 열리는 깔끔한 HTML 문서로 로컬 변환합니다.`,
    stepsHtmlTo: (t) => [
      '`.html` 파일 또는 CSS, JS, 이미지, 폰트가 포함된 `.zip` 프로젝트를 놓으세요.',
      '격리 미리보기에서 스타일과 리소스가 제대로 로드되었는지 확인합니다.',
      `오른쪽 설정에서 ${t} 출력 옵션을 조정합니다.`,
      `${t}로 변환을 눌러 결과를 다운로드합니다.`,
    ],
    stepsToHtml: (s) => [
      `\`${s}\` 파일을 드롭하거나 선택합니다.`,
      '오른쪽 패널에서 출력 옵션을 선택합니다.',
      'HTML로 변환을 클릭하고 렌더링/소스 탭을 확인합니다.',
      '`.html` 파일을 다운로드하거나 복사합니다.',
    ],
    notesVideo: [
      '가상 시계가 CSS/Web 애니메이션과 SVG SMIL을 정지시켜 프레임 누락을 방지합니다.',
      '언제든지 일시정지, 계속 또는 취소할 수 있습니다.',
      'MP4는 WebCodecs H.264가 필요하며, 미지원 시 WebM 또는 GIF를 사용하세요.',
    ],
    notesImage: [
      '외부 CDN 폰트/이미지가 CORS로 차단되면 `.zip`에 함께 넣어 업로드하세요.',
      '전체 페이지 캡처 높이는 메모리 보호를 위해 16,000px로 제한됩니다.',
    ],
    notesDocTo: (t) => [
      `${t} 파일은 전용 클라이언트 엔진이 메모리에서 직접 생성합니다.`,
      '외부 API나 클라우드 렌더러를 사용하지 않습니다.',
    ],
    notesFromDoc: (s) => [
      `${s} 파일은 브라우저 안에서만 분석되며 외부로 전송되지 않습니다.`,
      '지원되는 이미지는 Data URI로 내장되어 오프라인에서도 보입니다.',
    ],
    notesData: (s) => [
      `${s} 데이터를 JavaScript 없이 동작하는 \`<details>\` 트리와 표로 변환합니다.`,
      '구문 오류는 로컬에서 즉시 표시됩니다.',
    ],
    docLinkLabels: {
      render: 'HTML·ZIP 렌더링 엔진 문서',
      video: '가상 시계 영상 렌더링 문서',
      formats: '지원 형식 및 엔진 레퍼런스',
    },
    faqPrivacyQ: '파일이 서버로 업로드되나요?',
    faqPrivacyA: '아니요. 모든 변환은 이 브라우저 탭의 메모리 안에서 로컬로 실행됩니다.',
    faqZipQ: 'CSS, JS, 이미지가 포함된 ZIP 프로젝트도 지원하나요?',
    faqZipA: '네. `index.html`을 자동으로 찾고 상대 경로를 Data URI로 결합합니다.',
    faqVideoQ: 'MP4 인코더가 미지원으로 표시되면 어떻게 하나요?',
    faqVideoA: '가짜 파일을 생성하지 않고 WebM, GIF 또는 APNG 사용을 안내합니다.',
    faqOfflineQ: '오프라인에서도 작동하나요?',
    faqOfflineA: '네. 변환기 JS 청크가 로드된 이후에는 인터넷 없이 사용할 수 있습니다.',
  },
  it: {
    metaTitle: (n) => `Convertitore ${n} locale e gratuito — htmlbench`,
    metaDescHtmlTo: (s, t) =>
      `Converti file ${s} o progetti ZIP in ${t} localmente nel browser senza caricamenti su server.`,
    metaDescToHtml: (s) =>
      `Converti file ${s} in HTML pulito e autonomo direttamente nel browser senza upload.`,
    cardDescHtmlTo: (t, z) =>
      z ? `Converti HTML o progetti ZIP in ${t} localmente.` : `Esporta file HTML in ${t} in locale.`,
    cardDescToHtml: (s) => `Trasforma file ${s} in HTML portatile con risorse incorporate.`,
    overviewHtmlTo: (t) =>
      `Esporta file HTML o progetti ZIP completi in ${t} direttamente nel browser, senza caricare documenti su server remoti.`,
    overviewToHtml: (s) =>
      `Trasforma file ${s} in documenti HTML puliti e pronti per l’uso offline.`,
    stepsHtmlTo: (t) => [
      'Trascina un file `.html` o un progetto `.zip` (con CSS, JS, immagini e font).',
      'Verifica nell’anteprima isolata che stili e risorse siano caricati correttamente.',
      `Configura le opzioni per ${t} nel pannello laterale.`,
      `Fai clic su Converti in ${t} e scarica il file.`,
    ],
    stepsToHtml: (s) => [
      `Trascina o seleziona il tuo file \`${s}\`.`,
      'Imposta le opzioni di output nella barra laterale.',
      'Fai clic su Converti in HTML e controlla le schede Renderizzato e Sorgente.',
      'Scarica il file `.html` o copia il codice.',
    ],
    notesVideo: [
      'Il clock virtuale mette in pausa animazioni CSS/Web e SVG SMIL per evitare fotogrammi persi.',
      'Puoi mettere in pausa, riprendere o annullare in qualsiasi momento.',
      'MP4 richiede WebCodecs H.264; in alternativa usa WebM o GIF.',
    ],
    notesImage: [
      'Inserisci font e immagini esterne in un `.zip` per evitare blocchi CORS.',
      'La cattura a pagina intera è limitata a 16.000 px di altezza.',
    ],
    notesDocTo: (t) => [
      `Il file ${t} viene generato direttamente nella memoria locale del browser.`,
      'Nessun dato viene inviato a servizi esterni.',
    ],
    notesFromDoc: (s) => [
      `Il file ${s} viene analizzato localmente senza uscire dal dispositivo.`,
      'Le immagini supportate vengono incorporate come data URI.',
    ],
    notesData: (s) => [
      `I dati ${s} creano alberi \`<details>\` interattivi funzionanti anche senza JavaScript.`,
      'Gli errori di sintassi vengono mostrati immediatamente.',
    ],
    docLinkLabels: {
      render: 'Guida al motore HTML e ZIP',
      video: 'Guida al rendering video',
      formats: 'Riferimento formati e motori',
    },
    faqPrivacyQ: 'Il file viene caricato su un server?',
    faqPrivacyA: 'No. Tutta la conversione avviene localmente nella memoria RAM del browser.',
    faqZipQ: 'Supporta progetti ZIP con CSS, JS e immagini?',
    faqZipA: 'Sì. htmlbench individua `index.html` e incorpora automaticamente i percorsi relativi.',
    faqVideoQ: 'Cosa succede se il browser non supporta MP4 WebCodecs?',
    faqVideoA: 'htmlbench verifica il supporto reale e suggerisce WebM, GIF o APNG al posto di un file falso.',
    faqOfflineQ: 'Funziona offline dopo il caricamento?',
    faqOfflineA: 'Sì, una volta caricato il modulo JS dello strumento.',
  },
};

export function getLocalizedCardDescription(converter: ConverterDefinition, locale: Locale): string {
  if (locale === 'en') return converter.description;
  const t = TEMPLATES[locale];
  return converter.direction === 'html-to'
    ? t.cardDescHtmlTo(converter.targetLabel, Boolean(converter.supportsZip))
    : t.cardDescToHtml(converter.sourceLabel);
}

export function getLocalizedConverterContent(
  converter: ConverterDefinition,
  locale: Locale,
): ConverterPageContent {
  if (locale === 'en') {
    return CONVERTER_CONTENT[converter.slug];
  }
  const t = TEMPLATES[locale];
  const localName = getLocalizedConverterName(converter, locale);
  const isVideo = converter.category === 'Video & animation';
  const isImage = converter.category === 'Images';
  const isData = converter.category === 'Code & data';

  const docSlug = isVideo
    ? '/docs/video-and-animation-rendering/'
    : converter.supportsZip && (isImage || converter.slug === 'html-to-pdf' || converter.slug === 'html-to-zip')
      ? '/docs/html-rendering-engine/'
      : '/docs/document-and-data-formats/';

  const docLabel = isVideo
    ? t.docLinkLabels.video
    : docSlug.includes('html-rendering-engine')
      ? t.docLinkLabels.render
      : t.docLinkLabels.formats;

  const notes = isVideo
    ? t.notesVideo
    : isImage
      ? t.notesImage
      : isData
        ? t.notesData(converter.sourceLabel)
        : converter.direction === 'html-to'
          ? t.notesDocTo(converter.targetLabel)
          : t.notesFromDoc(converter.sourceLabel);

  const faqs = [
    { q: t.faqPrivacyQ, a: t.faqPrivacyA },
    ...(converter.supportsZip ? [{ q: t.faqZipQ, a: t.faqZipA }] : []),
    ...(isVideo ? [{ q: t.faqVideoQ, a: t.faqVideoA }] : []),
    { q: t.faqOfflineQ, a: t.faqOfflineA },
  ];

  return {
    metaTitle: t.metaTitle(localName),
    metaDescription:
      converter.direction === 'html-to'
        ? t.metaDescHtmlTo(converter.sourceLabel, converter.targetLabel)
        : t.metaDescToHtml(converter.sourceLabel),
    overview:
      converter.direction === 'html-to'
        ? t.overviewHtmlTo(converter.targetLabel, converter.category)
        : t.overviewToHtml(converter.sourceLabel, converter.category),
    engineSummary:
      converter.direction === 'html-to'
        ? t.cardDescHtmlTo(converter.targetLabel, Boolean(converter.supportsZip))
        : t.cardDescToHtml(converter.sourceLabel),
    steps:
      converter.direction === 'html-to'
        ? t.stepsHtmlTo(converter.targetLabel)
        : t.stepsToHtml(converter.sourceLabel),
    notes,
    docHref: localizePath(docSlug, locale),
    docLabel,
    faqs,
  };
}
