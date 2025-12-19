import { Html, Head, Main, NextScript } from "next/document";

// 모든 페이지에 공통적으로 적용이 되는 html === index.html
export default function Document() {
  return (
    <Html lang="kr">
      <Head />
      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
