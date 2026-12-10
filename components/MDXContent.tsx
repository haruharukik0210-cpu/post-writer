import { createElement, type ComponentType } from "react";
import * as runtime from "react/jsx-runtime";

type MDXComponents = Record<string, ComponentType<never>>;

interface MDXContentProps {
	code: string; // post.body（Velite の s.mdx() が作った本文のコード）
	components?: MDXComponents; // 本文の h1 や <Callout> を、どの部品で表示するか
}

// 本文のコード（文字列）を実行して、React のコンポーネントに戻す
function getMDXComponent(code: string) {
	const fn = new Function(code);
	return fn({ ...runtime }).default;
}

// contentlayer の useMDXComponent の代わり
export function MDXContent({ code, components }: MDXContentProps) {
	return createElement(getMDXComponent(code), { components });
}
