'use client';

import { useEffect } from 'react';

import { useSiteLang } from '@/hooks/useSiteLang';
import { convertVndText, useCurrency, VND_AMOUNT } from '@/lib/currency';

const HAS_VND = new RegExp(VND_AMOUNT.source, 'u');
/** Số đứng riêng, chữ "đ" nằm ở thẻ ngay sau (giá to trên thẻ gói: số lớn, "đ" nhỏ). */
const BARE_AMOUNT = /^\s*\d{1,3}(?:[.,]\d{3})+\s*$/;
const isDongText = (text: string | null | undefined) => /^\s*(?:đ|₫)\s*$/.test(text ?? '');
const isDongSign = (el: Element | null | undefined) => isDongText(el?.textContent);
const SKIP = 'script,style,noscript,textarea,input,select,[data-no-currency]';

/**
 * Khách chọn USD → đổi mọi giá VND đang hiện trên trang sang USD (bảng giá, thực đơn,
 * khung đặt…), kể cả phần hiện ra sau (mở khung, đổi trang). Chọn lại VND → trả nguyên chữ cũ.
 * Chỉ đổi chữ hiển thị; dữ liệu gửi đi và giá tính ở máy chủ vẫn là VND.
 */
export function PriceConverter({ rate }: { rate: number }) {
  const { lang } = useSiteLang();
  const currency = useCurrency(lang);

  useEffect(() => {
    if (currency !== 'USD' || !(rate > 0)) return;
    const shown = new Map<Text, { original: string; converted: string }>();

    const convert = (node: Text) => {
      const value = node.nodeValue ?? '';
      const record = shown.get(node);
      if (record && value === record.converted) return; // chữ mình vừa đổi
      if (node.parentElement?.closest(SKIP)) return void shown.delete(node);
      if (HAS_VND.test(value)) return replace(node, convertVndText(value, rate));
      const sign = node.parentElement?.nextElementSibling;
      const signText = sign?.firstChild;
      // "đ" có thể đã bị ẩn ở lần đổi trước (React vừa cập nhật lại số khi khách gạt ngày).
      const signIsDong =
        isDongSign(sign) || (signText instanceof Text && isDongText(shown.get(signText)?.original));
      if (BARE_AMOUNT.test(value) && signIsDong) {
        replace(node, convertVndText(`${value.trim()}đ`, rate));
        // Ẩn chữ "đ" đi kèm (chỉ đổi chữ, không xoá thẻ của React).
        if (signText instanceof Text && signText.nodeValue) replace(signText, '');
        return;
      }
      shown.delete(node);
    };
    const replace = (node: Text, converted: string) => {
      shown.set(node, { original: node.nodeValue ?? '', converted });
      node.nodeValue = converted;
    };
    const walk = (root: Node) => {
      if (root.nodeType === Node.TEXT_NODE) return convert(root as Text);
      if (!(root instanceof Element) || root.closest(SKIP)) return;
      const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
      for (let n = walker.nextNode(); n; n = walker.nextNode()) convert(n as Text);
    };

    walk(document.body);
    const observer = new MutationObserver((mutations) => {
      for (const m of mutations) {
        if (m.type === 'characterData') convert(m.target as Text);
        else m.addedNodes.forEach(walk);
      }
    });
    observer.observe(document.body, { subtree: true, childList: true, characterData: true });

    return () => {
      observer.disconnect();
      shown.forEach(({ original, converted }, node) => {
        if (node.isConnected && node.nodeValue === converted) node.nodeValue = original;
      });
    };
  }, [currency, rate]);

  return null;
}
