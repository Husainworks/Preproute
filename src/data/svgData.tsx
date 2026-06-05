import React from 'react';

export const SvgIcon = ({ children, className, ...props }: React.SVGProps<SVGSVGElement>) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" className={className} {...props}>
    {children}
  </svg>
);

export const LogoSvg = (props: React.SVGProps<SVGSVGElement>) => (
  <svg fill="currentColor" viewBox="0 0 24 24" {...props}>
    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 14H9V8h2v8zm4 0h-2V8h2v8z"></path>
  </svg>
);

export const BellSvg = (props: React.SVGProps<SVGSVGElement>) => (
  <SvgIcon {...props}>
    <svg viewBox="0 0 21 23" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M7.11417 17.179C9.32852 17.4417 11.5662 17.4417 13.7805 17.179C15.9542 16.9216 18.09 16.4086 20.1435 15.6507C18.4044 13.7243 17.4435 11.2202 17.4473 8.625V7.75C17.4473 5.89348 16.7098 4.11301 15.3971 2.80025C14.0843 1.4875 12.3038 0.75 10.4473 0.75C8.59082 0.75 6.81034 1.4875 5.49759 2.80025C4.18483 4.11301 3.44733 5.89348 3.44733 7.75V8.625C3.45085 11.2204 2.48948 13.7244 0.75 15.6507C2.77183 16.3973 4.90333 16.9165 7.11417 17.179ZM13.7805 17.179C13.9486 17.7038 13.9904 18.261 13.9025 18.805C13.8146 19.3491 13.5995 19.8647 13.2746 20.3098C12.9498 20.755 12.5244 21.1172 12.0331 21.3669C11.5418 21.6166 10.9984 21.7467 10.4473 21.7467C9.89623 21.7467 9.35291 21.6166 8.86161 21.3669C8.37031 21.1172 7.94492 20.755 7.62006 20.3098C7.2952 19.8647 7.08006 19.3491 6.99215 18.805C6.90424 18.261 6.94605 17.7038 7.11417 17.179" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  </SvgIcon>
);

export const ChevronDownSvg = (props: React.SVGProps<SVGSVGElement>) => (
  <SvgIcon {...props}>
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <mask id="mask0_514_1093" maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
        <rect width="24" height="24" fill="white"/>
      </mask>
      <g mask="url(#mask0_514_1093)">
        <path d="M12 15L7 10H17L12 15Z" fill="#374151"/>
      </g>
    </svg>
  </SvgIcon>
);

export const SidebarIcon1 = (props: React.SVGProps<SVGSVGElement>) => (
  <SvgIcon {...props}><path d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path></SvgIcon>
);
export const SidebarIcon2 = (props: React.SVGProps<SVGSVGElement>) => (
  <SvgIcon {...props}><path d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path></SvgIcon>
);
export const SidebarIcon3 = (props: React.SVGProps<SVGSVGElement>) => (
  <SvgIcon {...props}><path d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path></SvgIcon>
);
export const SidebarIcon4 = (props: React.SVGProps<SVGSVGElement>) => (
  <SvgIcon {...props}><path d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path></SvgIcon>
);
export const SidebarIcon5 = (props: React.SVGProps<SVGSVGElement>) => (
  <SvgIcon {...props}><path d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path></SvgIcon>
);
export const SidebarIcon6 = (props: React.SVGProps<SVGSVGElement>) => (
  <SvgIcon {...props}><path d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path></SvgIcon>
);
export const SidebarIcon7 = (props: React.SVGProps<SVGSVGElement>) => (
  <SvgIcon {...props}><path d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path></SvgIcon>
);
export const SidebarIcon8 = (props: React.SVGProps<SVGSVGElement>) => (
  <SvgIcon {...props}><path d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path></SvgIcon>
);
export const SidebarIcon9 = (props: React.SVGProps<SVGSVGElement>) => (
  <SvgIcon {...props}><path d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path></SvgIcon>
);
export const SidebarIcon10 = (props: React.SVGProps<SVGSVGElement>) => (
  <SvgIcon {...props}><path d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path></SvgIcon>
);
export const SidebarIcon11 = (props: React.SVGProps<SVGSVGElement>) => (
  <SvgIcon {...props}><path d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path></SvgIcon>
);
export const SidebarIconBottom = (props: React.SVGProps<SVGSVGElement>) => (
  <SvgIcon {...props}>
    <path d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path>
    <path d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path>
  </SvgIcon>
);

export const CheckCircleSvg = (props: React.SVGProps<SVGSVGElement>) => (
  <svg fill="currentColor" viewBox="0 0 20 20" {...props}>
    <path clipRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" fillRule="evenodd"></path>
  </svg>
);

export const ChevronRightSvg = (props: React.SVGProps<SVGSVGElement>) => (
  <SvgIcon {...props}>
    <path d="M9 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path>
  </SvgIcon>
);

export const EditSvg = (props: React.SVGProps<SVGSVGElement>) => (
  <SvgIcon {...props}>
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M18.1094 1.89082C17.6992 1.48066 17.1428 1.25024 16.5627 1.25024C15.9826 1.25024 15.4263 1.48066 15.016 1.89082L14.0519 2.85499L17.1452 5.94832L18.1094 4.98415C18.5195 4.57393 18.75 4.01758 18.75 3.43749C18.75 2.85739 18.5195 2.30104 18.1094 1.89082ZM16.261 6.83249L13.1677 3.73915L3.04271 13.8642C2.52842 14.3782 2.15036 15.0123 1.94271 15.7092L1.27605 17.9467C1.24386 18.0546 1.24146 18.1693 1.2691 18.2785C1.29674 18.3877 1.35339 18.4875 1.43306 18.5671C1.51273 18.6468 1.61245 18.7035 1.72168 18.7311C1.8309 18.7587 1.94557 18.7563 2.05355 18.7242L4.29105 18.0575C4.9879 17.8498 5.62201 17.4718 6.13605 16.9575L16.261 6.83249Z" fill="currentColor"/>
    </svg>
  </SvgIcon>
);

export const TagSvg = (props: React.SVGProps<SVGSVGElement>) => (
  <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
    <mask id="mask0_514_1118" maskUnits="userSpaceOnUse" x="0" y="0" width="18" height="18">
      <rect width="18" height="18" fill="#D9D9D9"/>
    </mask>
    <g mask="url(#mask0_514_1118)">
      <path d="M9.1764 10.9946C9.86877 10.9946 10.4659 10.7711 10.9678 10.3241C11.4696 9.877 11.7206 9.33031 11.7206 8.68406C11.7206 8.13506 11.5478 7.66656 11.2021 7.27856C10.8565 6.89056 10.426 6.69656 9.91065 6.69656C9.4769 6.69656 9.10259 6.83844 8.78771 7.12219C8.47284 7.40581 8.3154 7.7505 8.3154 8.15625C8.3154 8.336 8.35265 8.50956 8.42715 8.67694C8.50165 8.84419 8.60715 9.00237 8.74365 9.1515L9.32209 8.63081C9.23646 8.56731 9.17227 8.49756 9.12952 8.42156C9.08677 8.34569 9.0654 8.2635 9.0654 8.175C9.0654 7.999 9.13846 7.83675 9.28459 7.68825C9.43071 7.53962 9.6394 7.46531 9.91065 7.46531C10.199 7.46531 10.4485 7.57806 10.6591 7.80356C10.8696 8.02906 10.9749 8.32881 10.9749 8.70281C10.9749 9.11919 10.8083 9.481 10.4752 9.78825C10.1421 10.0955 9.7154 10.2491 9.19515 10.2491C8.59802 10.2491 8.08434 10.0116 7.65409 9.53662C7.22384 9.06163 7.00871 8.46594 7.00871 7.74956C7.00871 7.38706 7.07984 7.03775 7.22209 6.70162C7.36446 6.36562 7.57021 6.063 7.83934 5.79375L7.28996 5.25863C6.95721 5.5885 6.69902 5.96637 6.5154 6.39225C6.33177 6.81825 6.23996 7.26444 6.23996 7.73081C6.23996 8.62881 6.52265 9.39731 7.08802 10.0363C7.6534 10.6752 8.34952 10.9946 9.1764 10.9946ZM5.24902 15.75V12.9289C4.53652 12.2789 3.9834 11.5483 3.58965 10.7372C3.1959 9.92619 2.99902 9.09231 2.99902 8.23556C2.99902 6.57206 3.58315 5.15863 4.7514 3.99525C5.91965 2.83175 7.33552 2.25 8.99902 2.25C10.35 2.25 11.571 2.66131 12.6618 3.48394C13.7527 4.30656 14.4601 5.36881 14.7841 6.67069L15.5572 9.75C15.6101 9.93937 15.576 10.1117 15.4548 10.2671C15.3337 10.4224 15.1721 10.5 14.9701 10.5H13.499V13.0384C13.499 13.374 13.381 13.6599 13.145 13.896C12.9089 14.132 12.623 14.25 12.2874 14.25H10.499V15.75H9.74902V13.5H12.2874C12.422 13.5 12.5326 13.4568 12.6193 13.3703C12.7058 13.2836 12.749 13.173 12.749 13.0384V9.75H14.774L14.0615 6.84375C13.774 5.69662 13.1567 4.76925 12.2096 4.06163C11.2625 3.35387 10.1923 3 8.99902 3C7.54902 3 6.31152 3.50863 5.28652 4.52588C4.26152 5.54325 3.74902 6.77694 3.74902 8.22694C3.74902 8.97694 3.90215 9.687 4.2084 10.3571C4.51465 11.0274 4.94902 11.625 5.51152 12.15L5.99902 12.6V15.75H5.24902Z" fill="#FEFEFF"/>
    </g>
  </svg>
)

export const ClockSvg = (props: React.SVGProps<SVGSVGElement>) => (
  <SvgIcon {...props}>
    <svg viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M7.99984 15.1667C4.5065 15.1667 1.6665 12.3267 1.6665 8.83333C1.6665 5.34 4.5065 2.5 7.99984 2.5C11.4932 2.5 14.3332 5.34 14.3332 8.83333C14.3332 12.3267 11.4932 15.1667 7.99984 15.1667ZM7.99984 3.5C5.05984 3.5 2.6665 5.89333 2.6665 8.83333C2.6665 11.7733 5.05984 14.1667 7.99984 14.1667C10.9398 14.1667 13.3332 11.7733 13.3332 8.83333C13.3332 5.89333 10.9398 3.5 7.99984 3.5Z" fill="currentColor"/>
      <path d="M8 9.16668C7.72667 9.16668 7.5 8.94001 7.5 8.66668V5.33334C7.5 5.06001 7.72667 4.83334 8 4.83334C8.27333 4.83334 8.5 5.06001 8.5 5.33334V8.66668C8.5 8.94001 8.27333 9.16668 8 9.16668Z" fill="currentColor"/>
      <path d="M10 1.83334H6C5.72667 1.83334 5.5 1.60668 5.5 1.33334C5.5 1.06001 5.72667 0.833344 6 0.833344H10C10.2733 0.833344 10.5 1.06001 10.5 1.33334C10.5 1.60668 10.2733 1.83334 10 1.83334Z" fill="currentColor"/>
    </svg>
  </SvgIcon>
);

export const InfoCircleSvg = (props: React.SVGProps<SVGSVGElement>) => (
  <SvgIcon {...props}>
    <svg viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
      <mask id="mask0_514_1164" maskUnits="userSpaceOnUse" x="0" y="0" width="20" height="20">
        <rect width="20" height="20" fill="#D9D9D9"/>
      </mask>
      <g mask="url(#mask0_514_1164)">
        <path d="M11.2498 12.1154C11.4218 12.1154 11.5732 12.05 11.7042 11.9192C11.835 11.7882 11.9005 11.6367 11.9005 11.4648C11.9005 11.2927 11.835 11.1413 11.7042 11.0104C11.5732 10.8796 11.4218 10.8142 11.2498 10.8142C11.0779 10.8142 10.9264 10.8796 10.7955 11.0104C10.6646 11.1413 10.5992 11.2927 10.5992 11.4648C10.5992 11.6367 10.6646 11.7882 10.7955 11.9192C10.9264 12.05 11.0779 12.1154 11.2498 12.1154ZM10.8813 9.76917H11.6184C11.6398 9.41986 11.6948 9.15681 11.7836 8.98C11.8722 8.80319 12.0853 8.55667 12.423 8.24042C12.7755 7.91986 13.0212 7.63382 13.16 7.38229C13.2989 7.13062 13.3684 6.84188 13.3684 6.51604C13.3684 5.95507 13.1683 5.48736 12.7682 5.11292C12.3682 4.73847 11.8621 4.55125 11.2498 4.55125C10.7872 4.55125 10.3762 4.67625 10.0167 4.92625C9.65713 5.17625 9.38331 5.51708 9.19525 5.94875L9.87171 6.24687C10.0287 5.9209 10.2201 5.67646 10.4461 5.51354C10.6721 5.35063 10.94 5.26917 11.2498 5.26917C11.6473 5.26917 11.9769 5.38694 12.2386 5.6225C12.5004 5.85819 12.6313 6.16243 12.6313 6.53521C12.6313 6.76174 12.5677 6.9725 12.4405 7.1675C12.3134 7.3625 12.0949 7.59729 11.785 7.87187C11.4335 8.1784 11.195 8.45965 11.0696 8.71562C10.9441 8.97146 10.8813 9.32264 10.8813 9.76917ZM6.76275 14.1667C6.37914 14.1667 6.05887 14.0382 5.80192 13.7813C5.54498 13.5243 5.4165 13.204 5.4165 12.8204V3.84625C5.4165 3.46264 5.54498 3.14236 5.80192 2.88542C6.05887 2.62847 6.37914 2.5 6.76275 2.5H15.7369C16.1205 2.5 16.4408 2.62847 16.6978 2.88542C16.9547 3.14236 17.0832 3.46264 17.0832 3.84625V12.8204C17.0832 13.204 16.9547 13.5243 16.6978 13.7813C16.4408 14.0382 16.1205 14.1667 15.7369 14.1667H6.76275ZM6.76275 13.3333H15.7369C15.8653 13.3333 15.9828 13.2799 16.0896 13.1731C16.1964 13.0663 16.2498 12.9488 16.2498 12.8204V3.84625C16.2498 3.71792 16.1964 3.60035 16.0896 3.49354C15.9828 3.38674 15.8653 3.33333 15.7369 3.33333H6.76275C6.63442 3.33333 6.51685 3.38674 6.41005 3.49354C6.30324 3.60035 6.24984 3.71792 6.24984 3.84625V12.8204C6.24984 12.9488 6.30324 13.0663 6.41005 13.1731C6.51685 13.2799 6.63442 13.3333 6.76275 13.3333ZM4.26275 16.6667C3.87914 16.6667 3.55887 16.5382 3.30192 16.2813C3.04498 16.0243 2.9165 15.7041 2.9165 15.3206V5.51292H3.74984V15.3206C3.74984 15.4488 3.80324 15.5663 3.91005 15.6731C4.01685 15.7799 4.13442 15.8333 4.26275 15.8333H14.0703V16.6667H4.26275Z" fill="#D1D5DB"/>
      </g>
    </svg>
  </SvgIcon>
);

export const FileSvg = (props: React.SVGProps<SVGSVGElement>) => (
  <SvgIcon {...props}>
    <svg viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
      <mask id="mask0_514_1173" maskUnits="userSpaceOnUse" x="0" y="0" width="20" height="20">
        <rect width="20" height="20" fill="#D9D9D9"/>
      </mask>
      <g mask="url(#mask0_514_1173)">
        <path d="M3.33333 15.8333H7.2275V9.16668H3.33333V15.8333ZM8.06083 15.8333H11.9392V4.16668H8.06083V15.8333ZM12.7725 15.8333H16.6667V10.8333H12.7725V15.8333ZM2.5 16.6667V8.33334H7.2275V3.33334H12.7725V10H17.5V16.6667H2.5Z" fill="#D1D5DB"/>
      </g>
    </svg>
  </SvgIcon>
);

export const CalendarSvg = (props: React.SVGProps<SVGSVGElement>) => (
  <SvgIcon {...props}>
    <path d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path>
  </SvgIcon>
);

export const LoginIllustrationSvg = (props: React.SVGProps<SVGSVGElement>) => (
  <svg fill="none" viewBox="0 0 500 500" xmlns="http://www.w3.org/2000/svg" {...props}>
    <path d="M120 280 L180 280 L160 220 L100 220 Z" fill="#E2E8F0"></path>
    <path d="M80 280 L420 280 L420 290 L80 290 Z" fill="#64748B"></path>
    <path d="M90 290 L90 380 M180 290 L180 380 M320 290 L320 380 M400 290 L400 380" stroke="#64748B" strokeWidth="2"></path>
    <path d="M210 180 L250 180 L250 350 L210 350 Z" fill="white" stroke="#64748B" strokeWidth="2"></path>
    <circle cx="220" cy="230" fill="black" r="3"></circle>
    <circle cx="240" cy="230" fill="black" r="3"></circle>
    <path d="M225 235 Q230 240 235 235" fill="none" stroke="black" strokeWidth="1.5"></path>
    <path d="M205 170 L255 170 L255 180 L205 180 Z" fill="#BFDBFE"></path>
    <path d="M205 350 L255 350 L255 360 L205 360 Z" fill="#BFDBFE"></path>
    <path d="M210 250 Q190 260 200 280" fill="none" stroke="#64748B" strokeWidth="2"></path>
    <path d="M250 250 Q280 260 270 290 Q260 300 240 280" fill="none" stroke="#64748B" strokeWidth="2"></path>
    <circle cx="300" cy="200" fill="none" r="5" stroke="#64748B" strokeWidth="1.5"></circle>
    <path d="M130 180 L140 180 M135 175 L135 185" stroke="#64748B" strokeWidth="1.5"></path>
    <path d="M370 240 L380 240 M375 235 L375 245" stroke="#64748B" strokeWidth="1.5"></path>
  </svg>
);

export const LoginFilmStripSvg = (props: React.SVGProps<SVGSVGElement>) => (
  <svg fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 50 20" {...props}>
    <path d="M5,10 C15,0 25,20 35,5 C40,0 45,5 45,10"></path>
    <circle cx="10" cy="8" fill="currentColor" r="1"></circle>
    <circle cx="20" cy="12" fill="currentColor" r="1"></circle>
    <circle cx="30" cy="10" fill="currentColor" r="1"></circle>
    <circle cx="40" cy="7" fill="currentColor" r="1"></circle>
  </svg>
);

export const DeleteSvg = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
    <path d="M12.2833 7.50001L11.995 15M8.005 15L7.71667 7.50001M13.125 4.49417C14.0948 4.56925 15.0616 4.6796 16.0233 4.82501C16.3083 4.86834 16.5917 4.91417 16.875 4.96334M16.0233 4.82501L15.1333 16.3942C15.097 16.8652 14.8842 17.3051 14.5375 17.626C14.1908 17.9469 13.7358 18.1251 13.2633 18.125H6.73667C6.26425 18.1251 5.80919 17.9469 5.46248 17.626C5.11578 17.3051 4.90299 16.8652 4.86667 16.3942L3.97667 4.82501M3.97667 4.82501C3.69167 4.86751 3.40833 4.91334 3.125 4.96251M3.97667 4.82501C4.93844 4.67961 5.9052 4.56926 6.875 4.49417M13.125 4.49417V3.73084C13.125 2.74751 12.3667 1.92751 11.3833 1.89667C10.4613 1.86721 9.53865 1.86721 8.61667 1.89667C7.63333 1.92751 6.875 2.74834 6.875 3.73084V4.49417M13.125 4.49417C11.0448 4.33341 8.95523 4.33341 6.875 4.49417" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

export const PlusSvg = (props: React.SVGProps<SVGSVGElement>) => (
 <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
<mask id="mask0_1362_922" maskUnits="userSpaceOnUse" x="0" y="0" width="20" height="20">
<rect width="20" height="20" fill="#D9D9D9"/>
</mask>
<g mask="url(#mask0_1362_922)">
<path d="M9.58333 10.4167H5V9.58333H9.58333V5H10.4167V9.58333H15V10.4167H10.4167V15H9.58333V10.4167Z" fill="#374151"/>
</g>
</svg>

);

export const DownloadSvg = (props: React.SVGProps<SVGSVGElement>) => (
  <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
<mask id="mask0_1362_660" maskUnits="userSpaceOnUse" x="0" y="0" width="20" height="20">
<rect width="20" height="20" fill="#D9D9D9"/>
</mask>
<g mask="url(#mask0_1362_660)">
<path d="M9.99984 12.9808L7.05109 10.0321L7.64088 9.4327L9.58317 11.375V4.16666H10.4165V11.375L12.3588 9.4327L12.9486 10.0321L9.99984 12.9808ZM5.51275 15.8333C5.12914 15.8333 4.80887 15.7049 4.55192 15.4479C4.29498 15.191 4.1665 14.8707 4.1665 14.4871V12.4679H4.99984V14.4871C4.99984 14.6154 5.05324 14.733 5.16005 14.8398C5.26685 14.9466 5.38442 15 5.51275 15H14.4869C14.6153 15 14.7328 14.9466 14.8396 14.8398C14.9464 14.733 14.9998 14.6154 14.9998 14.4871V12.4679H15.8332V14.4871C15.8332 14.8707 15.7047 15.191 15.4478 15.4479C15.1908 15.7049 14.8705 15.8333 14.4869 15.8333H5.51275Z" fill="#9CA3AF"/>
</g>
</svg>

);
