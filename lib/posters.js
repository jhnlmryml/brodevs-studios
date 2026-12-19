const toDataUri = (svg) => `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;

const makePoster = ({
                       accent = "#0047FF",
                       aspect = "landscape",
                    }) => {
   const width = aspect === "portrait" ? 1200 : 1600;
   const height = aspect === "portrait" ? 1600 : 1000;

   return toDataUri(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}">
         <defs>
            <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
               <stop offset="0%" stop-color="#050505" />
               <stop offset="45%" stop-color="#020b29" />
               <stop offset="100%" stop-color="#050505" />
            </linearGradient>

            <radialGradient id="glowA" cx="78%" cy="16%" r="46%">
               <stop offset="0%" stop-color="${accent}" stop-opacity="0.78" />
               <stop offset="55%" stop-color="${accent}" stop-opacity="0.16" />
               <stop offset="100%" stop-color="${accent}" stop-opacity="0" />
            </radialGradient>

            <radialGradient id="glowB" cx="20%" cy="80%" r="34%">
               <stop offset="0%" stop-color="#ffffff" stop-opacity="0.08" />
               <stop offset="55%" stop-color="#ffffff" stop-opacity="0.03" />
               <stop offset="100%" stop-color="#ffffff" stop-opacity="0" />
            </radialGradient>
         </defs>

         <rect width="100%" height="100%" rx="36" fill="url(#bg)" />
         <rect width="100%" height="100%" rx="36" fill="url(#glowA)" />
         <rect width="100%" height="100%" rx="36" fill="url(#glowB)" />

         <g opacity="0.14">
            <rect x="26" y="26" width="${width - 52}" height="${height - 52}" rx="30" fill="none" stroke="white" />
            <rect x="56" y="56" width="${width - 112}" height="${height - 112}" rx="26" fill="none" stroke="white" />
         </g>

         <g opacity="0.08" stroke="white">
            <line x1="${width * 0.28}" y1="0" x2="${width * 0.28}" y2="${height}" />
            <line x1="${width * 0.68}" y1="0" x2="${width * 0.68}" y2="${height}" />
            <line x1="0" y1="${height * 0.34}" x2="${width}" y2="${height * 0.34}" />
            <line x1="0" y1="${height * 0.73}" x2="${width}" y2="${height * 0.73}" />
         </g>

         <circle cx="${width * 0.84}" cy="${height * 0.14}" r="${aspect === "portrait" ? 120 : 96}" fill="${accent}" fill-opacity="0.22" />
         <circle cx="${width * 0.75}" cy="${height * 0.78}" r="${aspect === "portrait" ? 78 : 64}" fill="#ffffff" fill-opacity="0.04" />
      </svg>
   `);
};

export const widePosterVisual = makePoster({ accent: "#0047FF" });
export const showreelPosterVisual = makePoster({ accent: "#0047FF" });
export const campaignPosterVisual = makePoster({ accent: "#0047FF" });
export const rolloutPosterVisual = makePoster({ accent: "#0047FF" });
export const portraitPosterVisual = makePoster({ accent: "#0047FF", aspect: "portrait" });





