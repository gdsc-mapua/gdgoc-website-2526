import React from "react";

export const RoleBackgrounds: Record<string, React.ReactNode> = {
  "Chief Executives Officer": (
    <svg className="w-full h-auto drop-shadow-sm" viewBox="0 0 1138 368" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M2.5 32.5C2.5 15.9315 15.9315 2.5 32.5 2.5H1105.5C1122.07 2.5 1135.5 15.9315 1135.5 32.5V230.458C1135.5 247.026 1122.07 260.458 1105.5 260.458H809C792.431 260.458 779 273.889 779 290.458V323.432C779 339.811 765.862 353.163 749.485 353.428L32.9848 365.007C16.2288 365.278 2.5 351.769 2.5 335.011V32.5Z" fill="white" stroke="black" strokeWidth="5" />
    </svg>
  ),
  "Chief Operations Officer": (
    <svg className="w-full h-auto drop-shadow-sm" viewBox="0 0 1130 475" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M796.988 32.5V54.5V85C796.988 101.569 783.556 115 766.988 115H33.9547C17.5958 115 4.25128 128.066 3.99337 144.422C2.60361 232.559 1.27294 366 4.48775 366H286.011C302.579 366 315.988 379.431 315.988 396V442C315.988 458.569 329.419 472 345.988 472H1094.49C1111.06 472 1124.49 458.569 1124.49 442V32.5C1124.49 15.9315 1111.06 2.5 1094.49 2.5H826.988C810.419 2.5 796.988 15.9315 796.988 32.5Z" fill="#C3ECF6" />
      <path d="M796.988 54.5V32.5C796.988 15.9315 810.419 2.5 826.988 2.5H1094.49C1111.06 2.5 1124.49 15.9315 1124.49 32.5V442C1124.49 458.569 1111.06 472 1094.49 472H345.988C329.419 472 315.988 458.569 315.988 442V396C315.988 379.431 302.579 366 286.011 366C178.224 366 7.76313 366 4.48775 366C1.27294 366 2.60361 232.559 3.99337 144.422C4.25128 128.066 17.5958 115 33.9547 115H766.988C783.556 115 796.988 101.569 796.988 85V54.5Z" stroke="black" strokeWidth="5" />
    </svg>
  ),
  "Chief Communications Officer": (
    <svg className="w-full h-auto drop-shadow-sm" viewBox="0 0 1129 373" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M1096.5 2.5H32.5C15.9315 2.5 2.5 15.9315 2.5 32.5V340.483C2.5 357.252 16.2462 370.765 33.0129 370.478L762.513 358.004C778.879 357.724 792 344.377 792 328.009V304C792 287.431 805.431 274 822 274H1096.5C1113.07 274 1126.5 260.569 1126.5 244V32.5C1126.5 15.9315 1113.07 2.5 1096.5 2.5Z" fill="#FFE7A5" stroke="black" strokeWidth="5" />
    </svg>
  ),
  "Chief Technology Officer": (
    <svg className="w-full h-auto drop-shadow-sm" viewBox="0 0 1134 444" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M1100.66 2.5H829.163C825.02 2.5 821.663 5.85786 821.663 10V66C821.663 82.5685 808.231 96 791.663 96H32.9654C16.4741 96 3.07414 109.287 2.97988 125.778C2.52335 205.652 2.1048 323.5 3.16258 323.5H277.218C285.779 323.5 292.663 330.44 292.663 339C292.663 347.56 285.723 354.5 277.163 354.5H143.163C131.841 354.5 122.663 363.678 122.663 375C122.663 386.322 131.841 395.5 143.163 395.5H314.163C326.865 395.5 337.163 405.797 337.163 418.5C337.163 431.203 347.46 441.5 360.163 441.5H1100.66C1117.23 441.5 1130.66 428.069 1130.66 411.5V32.5C1130.66 15.9315 1117.23 2.5 1100.66 2.5Z" fill="#F8D8D8" stroke="black" strokeWidth="5" />
    </svg>
  ),
  "Chief Community Development Officer": (
    <svg className="w-full h-auto drop-shadow-sm" viewBox="0 0 1137 446" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M2.5 413V32.5C2.5 15.9315 15.9315 2.5 32.5 2.5H69.7408C85.8168 2.5 99.0637 15.1715 99.4731 31.2422C100.011 52.3403 100.105 73.5 98.5 73.5C95.5 73.5 318.5 78 318.5 73.5V87.4931C318.5 104.062 331.931 117.5 348.5 117.5H1104.5C1121.07 117.5 1134.5 130.931 1134.5 147.5V413C1134.5 429.569 1121.07 443 1104.5 443H32.5C15.9315 443 2.5 429.569 2.5 413Z" fill="#CCF6C5" stroke="black" strokeWidth="5" />
    </svg>
  )
};

export const roleLayoutConfig: Record<string, { zIndex: string, margin: string, padding: string, isRight: boolean, imageHeight: string }> = {
  "Chief Executives Officer": {
    zIndex: "z-50",
    margin: "md:mt-0 mb-6 md:mb-0",
    padding: "pl-[8%] pr-[8%] pt-[4%] pb-[4%]",
    isRight: false,
    imageHeight: "h-[65%] sm:h-[75%]", 
  },
  "Chief Operations Officer": {
    zIndex: "z-40",
    margin: "md:-mt-[7%] mb-6 md:mb-0",
    padding: "pl-[8%] pr-[8%] pt-[8%] pb-[%]",
    isRight: true,
    imageHeight: "h-[65%] sm:h-[75%]", 
  },
  "Chief Communications Officer": {
    zIndex: "z-30",
    margin: "md:-mt-[0%] mb-6 md:mb-0",
    padding: "pl-[9%] pr-[8%] pt-[8%] pb-[10%]",
    isRight: false,
    imageHeight: "h-[115%] sm:h-[125%]", 
  },
  "Chief Technology Officer": {
    zIndex: "z-20",
    margin: "md:-mt-[6%] mb-6 md:mb-0",
    padding: "pl-[8%] pr-[9%] pt-[10%] pb-[8%]",
    isRight: true,
    imageHeight: "h-[105%] sm:h-[115%]", 
  },
  "Chief Community Development Officer": {
    zIndex: "z-10",
    margin: "md:-mt-[7%] mb-6 md:mb-0",
    padding: "pl-[9%] pr-[8%] pt-[14%] pb-[6%]",
    isRight: false,
    imageHeight: "h-[115%] sm:h-[125%]", 
  }
};

export const RoleColors: Record<string, string> = {
  "Chief Executives Officer": "bg-white",
  "Chief Operations Officer": "bg-[#C3ECF6]",
  "Chief Communications Officer": "bg-[#FFE7A5]",
  "Chief Technology Officer": "bg-[#F8D8D8]",
  "Chief Community Development Officer": "bg-[#CCF6C5]"
};
