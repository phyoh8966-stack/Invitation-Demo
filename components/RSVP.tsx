"use client";

import { FormEvent, useEffect, useState } from "react";
import { motion } from "framer-motion";
import confetti from "canvas-confetti";
import { Heart, Send } from "lucide-react";

type Wish = { name: string; message: string; createdAt: number };
const WISHES_KEY = "phyo-eaint-wedding-wishes";
const RSVP_KEY = "phyo-eaint-wedding-rsvps";
const initialWishes: Wish[] = [
  { name: "မေ နှင့် မိသားစု", message: "ပျော်ရွှင်ကြည်နူးမှုတွေနဲ့ ပြည့်စုံပြီး တစ်နေ့ထက်တစ်နေ့ ပိုမိုချစ်ခင်ကြင်နာနိုင်ကြပါစေလို့ ဆုမွန်ကောင်းတောင်းပေးပါတယ်။", createdAt: 3 },
  { name: "သူငယ်ချင်းတစ်ဦး", message: "နှစ်ဦးသားရဲ့ လှပတဲ့ ဘဝခရီးလမ်းအစအတွက် အရမ်းဝမ်းသာဂုဏ်ယူမိပါတယ်။ ထာဝရပျော်ရွှင်ကြပါစေ!", createdAt: 2 },
];

export default function RSVP() {
  const [wishes, setWishes] = useState<Wish[]>(initialWishes);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(WISHES_KEY);
      if (saved) setWishes(JSON.parse(saved) as Wish[]);
    } catch (storageError) {
      console.error("Unable to load saved wedding wishes.", storageError);
      setError("ယခင်သိမ်းဆည်းထားသော ဆုမွန်ကောင်းစာသားများကို ဖွင့်၍မရပါ။");
    }
  }, []);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    const form = event.currentTarget;
    const formData = new FormData(form);
    const name = String(formData.get("name") ?? "").trim();
    const attendance = String(formData.get("attendance") ?? "");
    const wish = String(formData.get("wish") ?? "").trim();
    const newWish = wish ? { name, message: wish, createdAt: Date.now() } : null;

    try {
      const priorRsvps = JSON.parse(window.localStorage.getItem(RSVP_KEY) ?? "[]") as Record<string, string>[];
      priorRsvps.push({
        name,
        attendance,
        guests: String(formData.get("guests") ?? "1"),
        food: String(formData.get("food") ?? "အထူးရွေးချယ်ရန်မရှိပါ"),
        phone: String(formData.get("phone") ?? ""),
        submittedAt: new Date().toISOString(),
      });
      window.localStorage.setItem(RSVP_KEY, JSON.stringify(priorRsvps));
      if (newWish) {
        const updated = [newWish, ...wishes];
        window.localStorage.setItem(WISHES_KEY, JSON.stringify(updated));
        setWishes(updated);
      }
      form.reset();
      setSubmitted(true);
      confetti({ particleCount: 110, spread: 75, origin: { y: 0.72 }, colors: ["#D4AF37", "#F5EFEB", "#E6B9B2"] });
    } catch (storageError) {
      console.error("Unable to save wedding RSVP.", storageError);
      setError("လူကြီးမင်း၏ အကြောင်းပြန်ကြားချက်ကို သိမ်းဆည်း၍မရပါ။ ကျေးဇူးပြု၍ ထပ်မံကြိုးစားကြည့်ပါ။");
    }
  }

  return (
    <section id="rsvp" className="bg-[var(--theme-soft)] px-5 py-24 sm:px-8 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-xl text-center">
          <p className="section-kicker">လူကြီးမင်းအတွက် နေရာလေး စီစဉ်ထားပါသည်</p>
          <h2 className="font-display mt-4 text-4xl font-light sm:text-5xl">မင်္ဂလာပွဲသို့ ကြွရောက်ချီးမြှင့်ပါမည်လား?</h2>
          <p className="mt-4 text-sm leading-7 text-stone-500">၂၀၂၇ ခုနှစ်၊ မေလ (၁) ရက်နေ့ နောက်ဆုံးထား၍ အကြောင်းပြန်ကြားပေးပါရန် မေတ္တာရပ်ခံအပ်ပါသည်။ လူကြီးမင်းတို့ ကြွရောက်ချီးမြှင့်ခြင်းသည် ကျွန်ုပ်တို့အတွက် အထူးဂုဏ်ယူဝမ်းမြောက်စရာ ဖြစ်ပါသည်။</p>
        </div>
        <div className="mt-12 grid gap-12 md:grid-cols-[1.05fr_0.95fr] md:gap-16">
          <form onSubmit={handleSubmit} className="space-y-5 bg-[var(--theme-surface)] p-6 sm:p-9">
            <label className="block text-xs text-stone-600">လူကြီးမင်း၏ အမည်အပြည့်အစုံ *
              <input required name="name" autoComplete="name" maxLength={100} className="mt-2 w-full border-b border-stone-300 bg-transparent px-0 py-3 text-sm text-stone-800 outline-none transition focus:border-[var(--theme-accent)]" placeholder="အမည် ထည့်သွင်းပါ" />
            </label>
            <fieldset>
              <legend className="mb-3 text-xs text-stone-600">မင်္ဂလာပွဲသို့ တက်ရောက်နိုင်ခြင်း ရှိ/မရှိ? *</legend>
              <div className="flex flex-wrap gap-3">
                <label className="flex cursor-pointer items-center gap-2 rounded-full border border-stone-200 px-4 py-2.5 text-xs has-[:checked]:border-[var(--theme-accent)] has-[:checked]:bg-[var(--theme-soft)]">
                  <input required type="radio" name="attendance" value="Joyfully accepts" className="accent-[var(--theme-accent)]" /> ဝမ်းမြောက်စွာ တက်ရောက်ပါမည်
                </label>
                <label className="flex cursor-pointer items-center gap-2 rounded-full border border-stone-200 px-4 py-2.5 text-xs has-[:checked]:border-[var(--theme-accent)] has-[:checked]:bg-[var(--theme-soft)]">
                  <input required type="radio" name="attendance" value="Regretfully declines" className="accent-[var(--theme-accent)]" /> မတက်ရောက်နိုင်ပါသဖြင့် ခွင့်လွှတ်ပါရန်
                </label>
              </div>
            </fieldset>
            <div className="grid grid-cols-2 gap-4">
              <label className="text-xs text-stone-600">တက်ရောက်မည့် လူဦးရေ
                <select name="guests" defaultValue="1" className="mt-2 w-full border-b border-stone-300 bg-transparent py-3 text-sm outline-none focus:border-[var(--theme-accent)]">
                  {[1, 2, 3, 4, 5, 6].map((number) => <option key={number} value={number}>{number} ဦး</option>)}
                </select>
              </label>
              <label className="text-xs text-stone-600">အစားအသောက် ရွေးချယ်မှု
                <select name="food" defaultValue="အထူးရွေးချယ်ရန်မရှိပါ" className="mt-2 w-full border-b border-stone-300 bg-transparent py-3 text-sm outline-none focus:border-[var(--theme-accent)]">
                  <option value="အထူးရွေးချယ်ရန်မရှိပါ">အထူးရွေးချယ်ရန်မရှိပါ</option>
                  <option value="သက်သတ်လွတ် (Vegetarian)">သက်သတ်လွတ် (Vegetarian)</option>
                  <option value="သက်သတ်လွတ် (Vegan)">သက်သတ်လွတ် (Vegan)</option>
                  <option value="အခြား အစားအသောက်လိုအပ်ချက်">အခြား အစားအသောက်လိုအပ်ချက်</option>
                </select>
              </label>
            </div>
            <label className="block text-xs text-stone-600">ဆက်သွယ်ရန် ဖုန်းနံပါတ်
              <input name="phone" type="tel" autoComplete="tel" maxLength={30} className="mt-2 w-full border-b border-stone-300 bg-transparent px-0 py-3 text-sm outline-none focus:border-[var(--theme-accent)]" placeholder="အကြောင်းကြားစရာရှိပါက ဆက်သွယ်နိုင်ရန်" />
            </label>
            <label className="block text-xs text-stone-600">မင်္ဂလာမောင်နှံအတွက် ဆုမွန်ကောင်းစကား <span className="text-stone-400">(မဖြစ်မနေ ထည့်ရန်မလိုပါ)</span>
              <textarea name="wish" rows={3} maxLength={500} className="mt-2 w-full resize-y border-b border-stone-300 bg-transparent px-0 py-3 text-sm outline-none focus:border-[var(--theme-accent)]" placeholder="ကြည်နူးဖွယ် ဆုမွန်ကောင်းစကားလေး ရေးသားပေးပါ..." />
            </label>
            {error && <p role="alert" className="text-sm text-red-700">{error}</p>}
            {submitted && <p role="status" className="text-sm text-[var(--theme-accent-strong)]">ကျေးဇူးတင်ပါသည်! လူကြီးမင်း၏ အကြောင်းပြန်ကြားချက်ကို မှတ်တမ်းတင်ပြီးပါပြီ။</p>}
            <button type="submit" className="inline-flex items-center gap-2 rounded-full bg-[var(--theme-accent-strong)] px-6 py-3 text-xs font-medium tracking-wide text-white transition hover:bg-[var(--theme-accent)]">
              အတည်ပြုပေးပို့မည် <Send size={13} />
            </button>
            <p className="text-[11px] leading-5 text-stone-400">ဤ Live Demo တွင် အချက်အလက်များကို လက်ရှိ Browser အတွင်း၌သာ ယာယီသိမ်းဆည်းပေးပါသည်။ အမှန်တကယ် အသုံးပြုမည့် ဖိတ်စာများတွင် အချက်အလက်များ တိုက်ရိုက်လက်ခံရရှိနိုင်ရန် စနစ်တကျ ချိတ်ဆက်ပေးပါသည်။</p>
          </form>

          <div>
            <div className="flex items-center gap-2">
              <Heart size={15} className="text-[var(--theme-accent)]" />
              <p className="section-kicker">ချစ်ခင်ရသူများထံမှ ဆုမွန်ကောင်းစကားများ</p>
            </div>
            <h3 className="font-display mt-3 text-3xl sm:text-4xl">ဧည့်သည်တော်များ၏ ဆုတောင်းစကား</h3>
            <div className="mt-6 space-y-3">
              {wishes.length === 0 && <p className="text-sm text-stone-500">လူကြီးမင်း၏ ပထမဆုံး ဆုမွန်ကောင်းစကားလေးသည် ကျွန်ုပ်တို့အတွက် အထူးတန်ဖိုးရှိလှပါသည်။</p>}
              {wishes.slice(0, 5).map((wish, index) => (
                <motion.article key={`${wish.createdAt}-${index}`} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="border-l border-[var(--theme-border)] bg-[var(--theme-surface)] px-5 py-4">
                  <p className="font-display text-lg leading-7 text-stone-700">“{wish.message}”</p>
                  <p className="mt-2 text-[11px] tracking-wide text-[var(--theme-accent)]">ချစ်ခင်စွာဖြင့် - {wish.name}</p>
                </motion.article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}