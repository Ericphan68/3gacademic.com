'use client';

import { useSyncExternalStore } from 'react';

import type { SiteLang } from '@/lib/i18n/site';

/**
 * Tiền hiển thị trên website: giá gốc luôn là VND, USD chỉ là quy đổi tham khảo
 * theo tỷ giá trong Admin → Cấu hình. Khách thanh toán bằng VND tại quầy.
 */
export type Currency = 'VND' | 'USD';

/** Bản tiếng Anh mặc định USD; tiếng Việt, tiếng Hàn mặc định VND. */
export const DEFAULT_CURRENCY: Record<SiteLang, Currency> = { vi: 'VND', en: 'USD', ko: 'VND' };

const storageKey = (lang: SiteLang) => `lotus-currency-${lang}`;
const listeners = new Set<() => void>();

function read(lang: SiteLang): Currency {
  try {
    const v = window.localStorage.getItem(storageKey(lang));
    if (v === 'VND' || v === 'USD') return v;
  } catch {
    /* trình duyệt chặn localStorage → dùng mặc định */
  }
  return DEFAULT_CURRENCY[lang];
}

/** Khách tự chọn → nhớ riêng cho từng ngôn ngữ. */
export function setCurrency(lang: SiteLang, currency: Currency) {
  try {
    window.localStorage.setItem(storageKey(lang), currency);
  } catch {
    /* bỏ qua */
  }
  listeners.forEach((l) => l());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  const onStorage = (e: StorageEvent) => {
    if (e.key?.startsWith('lotus-currency-')) listener();
  };
  window.addEventListener('storage', onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener('storage', onStorage);
  };
}

export function useCurrency(lang: SiteLang): Currency {
  return useSyncExternalStore(
    subscribe,
    () => read(lang),
    () => DEFAULT_CURRENCY[lang],
  );
}

/** "$13" — dưới 10 đô giữ 2 số lẻ ("$1.35"). */
export function formatUsd(vnd: number, rate: number): string {
  const usd = vnd / rate;
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: usd < 10 ? 2 : 0,
    maximumFractionDigits: usd < 10 ? 2 : 0,
  }).format(usd);
}

/**
 * Số tiền VND trong chữ: "350.000đ", "350,000đ", "1.200.000 đ", "350.000 VND", "350.000₫".
 * Cần có dấu chấm/phẩy ngăn hàng nghìn để không nhầm với số khác (giờ, số người…).
 */
export const VND_AMOUNT = /(\d{1,3}(?:[.,]\d{3})+)\s?(?:đ|₫|VNĐ|VND|vnđ)(?![\p{L}\d])/gu;

export function convertVndText(text: string, rate: number): string {
  return text.replace(VND_AMOUNT, (_, digits: string) =>
    formatUsd(Number(digits.replace(/[.,]/g, '')), rate),
  );
}
