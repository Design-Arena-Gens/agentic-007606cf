"use client";

import { useMemo } from "react";

const captionPhrases = [
  "સાંજનો સમીર",
  "નર્મદાની પ્રતિધ્વનિ",
  "પ્રવાહી યાત્રા",
  "ડેમ પરના પગલા"
];

export default function Page() {
  const caption = useMemo(() => {
    const index = new Date().getDate() % captionPhrases.length;
    return captionPhrases[index];
  }, []);

  return (
    <main className="page">
      <div className="card">
        <section>
          <h1 className="title">
            સરદાર સરોવર ડેમ પર ફરતી સ્વપ્નીલ કોલેજ યુવતી
          </h1>
          <p className="subtitle">
            નર્મદા નદી પર સ્થિત સરદાર સરોવર ડેમના પ્રવાસી માર્ગ પર હળવા પગલે
            આગળ વધતીયે યુવતીનું આ ડિઝિટલ ચિત્ર તેની ઉર્જા, રંગો અને ફેશનને
            ઉજાગર કરે છે. લાલ શર્ટ અને વાદળી જીન્સની જોડણી સાથે, ક્રોસ-બોડી
            પાકીટને ભજવીતી આ કન્યાએ પ્રવાસની છટા વ્યક્ત કરી છે.
          </p>
        </section>
        <div className="artboard">
          <div className="sun" />
          <div className="caption">{caption}</div>
          <div className="hills" />
          <div className="dam" />
          <div className="spillway" />
          <div className="foreground-hill" />
          <div className="water" />
          <div className="girl">
            <div className="body">
              <div className="head">
                <div className="hair-back" />
                <div className="hair-front" />
              </div>
              <div className="torso">
                <div className="sling-bag">
                  <div className="sling-strap" />
                </div>
              </div>
              <div className="legs">
                <div className="leg">
                  <div className="shoe" />
                </div>
                <div className="leg">
                  <div className="shoe" />
                </div>
              </div>
            </div>
          </div>
        </div>
        <section className="details">
          <strong>દૃશ્યનો સાર:</strong> કોલેજનાં દિવસોની ઉર્જા સાથે પ્રવાસ
          પ્રેમને ઉજવતું આ ચિત્ર સ્મૃતિમાં સંગ્રહાય તેવું બનાવે છે. ડેમની પૃષ્ઠભૂમિ,
          વહેતું પાણી અને વાદળી આકાશ ગૂંચવાયેલાં વિચારોથી મુક્તિનો સંદેશ આપે છે.
        </section>
      </div>
    </main>
  );
}
