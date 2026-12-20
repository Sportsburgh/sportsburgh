export type Program = {
  sport: string;
  record: string;
  note: string;
};

/** Varsity programs with a record printed on an official site, Dec. 15, 2026. */
export const programsBySlug: Record<string, Program[]> = {
  panthers: [
    { sport: "Men’s basketball", record: "10–1", note: "0–0 ACC. Lost to West Virginia 93–59. Drexel is tonight." },
    { sport: "Women’s basketball", record: "8–2", note: "1–0 ACC. Beat Georgia Tech 70–67. Mercyhurst is Dec. 17." },
    { sport: "Volleyball", record: "33–1", note: "19–1 ACC. Swept No. 6 Florida. Final Four vs Wisconsin Dec. 17." },
    { sport: "Wrestling", record: "4–3", note: "Lost 11–22 to No. 18 Oklahoma on Dec. 12." },
    { sport: "Football", record: "6–6", note: "3–6 ACC. Fenway Bowl vs James Madison, Dec. 26." },
    { sport: "Men’s soccer", record: "9–5–4", note: "4–2–2 ACC. Season ended with a 0–1 double-OT loss to Grand Canyon." },
    { sport: "Women’s soccer", record: "7–8–3", note: "1–7–2 ACC. Closed 2–2 at SMU." },
    { sport: "Men’s swimming", record: "1–2", note: "Dual record. Diving is at Winter Nationals." },
    { sport: "Women’s swimming", record: "4–0", note: "Dual record as posted." },
    { sport: "Cross country", record: "10th / 15th", note: "ACC finish, men then women. NCAA meet was Nov. 21." },
    { sport: "Softball", record: "5–0 fall", note: "Fall ball only. Last win was 9–0 vs Case Western, Oct. 4." },
    { sport: "Baseball", record: "Not started", note: "First listed game is the Puerto Rico Challenge in February." },
    { sport: "Gymnastics", record: "Not started", note: "Panther Preview is Dec. 18." },
  ],
  duquesne: [
    { sport: "Men’s basketball", record: "8–3", note: "0–0 A-10. Beat Canisius 85–67. Delaware is tonight." },
    { sport: "Women’s basketball", record: "12–1", note: "1–0 A-10. Beat Western Michigan 66–48. At Akron Dec. 17." },
    { sport: "Football", record: "6–5", note: "5–2 NEC, co-champions. Closed 24–17 at Central Connecticut." },
    { sport: "Men’s soccer", record: "10–6–2", note: "6–2–0 A-10. Season ended with a 2–5 loss to Fordham." },
    { sport: "Women’s soccer", record: "5–9–4", note: "2–5–3 A-10. Closed with a 0–3 loss at La Salle." },
    { sport: "Volleyball", record: "18–12", note: "9–9 in conference. Lost 1–3 to Loyola Chicago in the A-10 tournament." },
    { sport: "Women’s bowling", record: "32–28", note: "In season. Last match was a loss to FDU at the NEC meet." },
    { sport: "Women’s lacrosse", record: "Not started", note: "2027 schedule is posted at 0–0." },
  ],
  "robert-morris": [
    { sport: "Men’s basketball", record: "3–9", note: "0–2 Horizon. Valentine scored 31 vs Monmouth. Vermont is Dec. 20." },
    { sport: "Women’s basketball", record: "6–5", note: "1–1 Horizon. Beat Shippensburg 73–17. At West Virginia tonight." },
    { sport: "Women’s hockey", record: "9–8–2", note: "Beat Assumption 4–2 on Dec. 5." },
    { sport: "Men’s hockey", record: "W 3–1", note: "Beat Canisius Dec. 5. The season record was not posted." },
    { sport: "Football", record: "6–6", note: "4–3 NEC. Season ended with a 22–26 loss to LIU." },
  ],
  "carnegie-mellon": [
    { sport: "Men’s basketball", record: "5–3", note: "0–0 UAA. Beat Middlebury 90–60. Next is at Chatham, Dec. 19." },
    { sport: "Women’s basketball", record: "6–2", note: "0–0 UAA. Beat Mt. Aloysius 88–49. Mount Union is Dec. 16." },
    { sport: "Football", record: "6–5", note: "4–3 Centennial. Bowl-series win at Stevenson, 35–16." },
    { sport: "Men’s soccer", record: "15–4–4", note: "3–2–2 UAA. Lost the NCAA semifinal to Cortland, 0–1 in OT." },
    { sport: "Women’s soccer", record: "11–4–3", note: "4–2–1 UAA. Lost to Lynchburg 2–1 in double OT." },
    { sport: "Volleyball", record: "28–6", note: "4–3 UAA. Lost the NCAA quarterfinal to Batten, 3–1." },
    { sport: "Men’s cross country", record: "19th", note: "NCAA. Second at the UAA meet." },
    { sport: "Women’s cross country", record: "10th", note: "NCAA, of 32 teams. Fourth at the UAA meet." },
    { sport: "Indoor track", record: "Not started", note: "First meet is Jan. 23." },
  ],
  "slippery-rock": [
    { sport: "Men’s basketball", record: "4–4", note: "0–2 PSAC. Lost to Millersville 89–91 on Dec. 5." },
    { sport: "Women’s basketball", record: "5–3", note: "1–1 PSAC. Lost to Millersville 64–79 on Dec. 5." },
    { sport: "Football", record: "14–1", note: "PSAC champions. Lost the national semifinal to Harding, 42–35." },
    { sport: "Men’s soccer", record: "5–6–7", note: "3–3–4. Lost the PSAC quarterfinal at Millersville, 0–2." },
    { sport: "Women’s soccer", record: "15–4–3", note: "13–1–2. Last listed result was a 0–1 loss to Frostburg State." },
    { sport: "Volleyball", record: "8–18", note: "2–12 PSAC West. Closed with a 3–2 win over Seton Hill." },
    { sport: "Men’s cross country", record: "7th", note: "PSAC championship meet." },
    { sport: "Women’s cross country", record: "5th", note: "PSAC championship meet." },
    { sport: "Baseball", record: "Not started", note: "2027 schedule is posted at 0–0." },
  ],
  "pennwest-california": [
    { sport: "Men’s basketball", record: "4–4", note: "Beat Waynesburg 84–58 on Dec. 12." },
    { sport: "Women’s basketball", record: "4–4", note: "Beat Salem 78–70 on Dec. 9." },
    { sport: "Football", record: "9–4", note: "Playoff loss at Slippery Rock, 21–42, on Nov. 28." },
    { sport: "Men’s soccer", record: "4–9–4", note: "3–6–1 PSAC West. Closed with a 4–1 win over Pitt-Johnstown." },
    { sport: "Volleyball", record: "10–18", note: "4–9 PSAC after a 3–2 win at Slippery Rock on Nov. 6." },
    { sport: "Men’s cross country", record: "11th", note: "PSAC championship meet." },
    { sport: "Women’s cross country", record: "7th", note: "PSAC. 16th at the NCAA regional." },
  ],
  washjeff: [
    { sport: "Men’s basketball", record: "4–4", note: "2–0 PAC. Beat Chatham 102–79. At Pitt-Bradford tonight." },
    { sport: "Women’s basketball", record: "6–2", note: "2–0 PAC. Beat Chatham 50–36. At Franciscan tonight." },
    { sport: "Football", record: "9–2", note: "7–0 PAC. Playoff loss to Christopher Newport, 27–37." },
    { sport: "Softball", record: "Not started", note: "2027 schedule is posted at 0–0." },
    { sport: "Men’s lacrosse", record: "Not started", note: "2027 schedule is posted at 0–0." },
  ],
  geneva: [
    { sport: "Men’s basketball", record: "6–3", note: "2–1 PAC. Beat Grove City 75–61. Maverick Ball scored 34." },
    { sport: "Football", record: "4–6", note: "2–5 PAC. Caleb Romano threw for 2,676 yards." },
  ],
  "seton-hill": [
    { sport: "Men’s basketball", record: "5–3", note: "1–1 PSAC. Beat Shippensburg 97–67. East Stroudsburg is today." },
    { sport: "Football", record: "4–7", note: "4–6 PSAC. Shut out PennWest California, 29–0." },
  ],
  "saint-vincent": [
    { sport: "Men’s basketball", record: "7–3", note: "3–1 PAC. Beat Grove City 82–59 on Dec. 12." },
    { sport: "Women’s basketball", record: "6–4", note: "3–1 PAC. Lost at Grove City 63–57 on Dec. 12." },
    { sport: "Football", record: "5–4", note: "3–4 PAC. First winning season since 2011." },
  ],
  "point-park": [
    { sport: "Men’s basketball", record: "1–6", note: "1–2 MEC through the Dec. 9 loss to West Liberty, 71–52." },
  ],
  chatham: [
    { sport: "Men’s basketball", record: "4–6", note: "2–3 PAC. Beat Thiel 89–62. Drew Vizenor had 30 and 11." },
    { sport: "Women’s basketball", record: "3–5", note: "1–3 PAC. Beat Carlow 83–60, the first home win." },
  ],
  carlow: [
    { sport: "Women’s basketball", record: "0–7", note: "Through the Dec. 7 loss at Chatham, 83–60." },
  ],
  "la-roche": [
    { sport: "Men’s basketball", record: "1–9", note: "Lost at Case Western Reserve, 81–65, on Dec. 11." },
  ],
};
