import "@/styles/globals.css";
import { ReactNode } from "react";
import type { AppProps } from "next/app";
import { NextPage } from "next";
import GlobalLayout from "@/components/global-layout";

type NextPageWithLayout = NextPage & {
  getLayout?: (page: ReactNode) => ReactNode;
};
//모든 page 컴포넌트의 부모 컴포넌트 == root 컴포넌트
export default function App({
  Component,
  pageProps,
}: AppProps & { Component: NextPageWithLayout }) {
  const getLayout = Component.getLayout ?? ((page: ReactNode) => page);

  return <GlobalLayout>{getLayout(<Component {...pageProps} />)}</GlobalLayout>;
}
