// Classes shared by the admin pages.

export const cardBase = 'rounded-[18px] border border-line bg-surface';
export const card = `${cardBase} p-5 sm:p-6`;

export const input =
  'min-h-12 w-full rounded-xl border-[1.5px] border-[#d6cdbd] bg-white px-3.5 py-2.5 transition hover:border-[#b9ad98] focus:border-primary focus:shadow-[0_0_0_4px_rgb(36_73_58/0.16)] focus:outline-none';

export const button =
  'inline-flex min-h-11 cursor-pointer items-center justify-center gap-2 rounded-full px-5 py-2.5 text-[0.95rem] font-bold whitespace-nowrap transition disabled:cursor-progress disabled:opacity-75';

export const primaryButton = `${button} bg-primary text-white hover:bg-primary-dark`;

export const ghostButton = `${button} border-[1.5px] border-line text-ink hover:border-primary`;
