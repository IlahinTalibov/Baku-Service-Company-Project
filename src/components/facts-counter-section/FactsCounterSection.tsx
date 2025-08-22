// import styles from "./FactsCounterSection.module.scss";

// import SlotCounter from "react-slot-counter";
// import { useEffect, useRef, useState } from "react";

// const facts: any = [
//     {
//       id: 0,
//       title: "Retail stores",
//       number: 320,
//       plus: true
//     },
//     {
//       id: 1,
//       title: "Customer",
//       number: 92000,
//       plus: false
//     },
//     {
//       id: 2,
//       title: "Positive Rating",
//       number: 5000,
//       plus: false
//     },
//     {
//       id: 3,
//       title: "Award Winning",
//       number: 20,
//       plus: true
//     },
//   ];

// const FactsCounterSection = () => {
//   const [isVisible, setIsVisible] = useState(false);
//   const sectionRef = useRef<HTMLDivElement>(null);

//   useEffect(() => {
//     const observer = new IntersectionObserver(
//       (entries) => {
//         entries.forEach((entry) => {
//           if (entry.isIntersecting) {
//             setIsVisible(true);
//           }
//         });
//       },
//       { threshold: 0.5 }
//     );

//     const currentSectionRef = sectionRef.current;
//     if (currentSectionRef) {
//       observer.observe(currentSectionRef);
//     }

//     return () => {
//       if (currentSectionRef) {
//         observer.unobserve(currentSectionRef);
//       }
//     };
//   }, []);

//   return (
//     <section id={styles.facts_counter_section} ref={sectionRef}>
//       <div className="container">
//         <div className={styles.facts_section}>
//           <div className={styles.facts_container}>
//             <div className={styles.facts_contents}>
//               {facts.map((element: any, idx: number) => {
//                 return (
//                   <div key={idx} className={styles.fact_card}>
//                     <div className={styles.fact_counter}>
//                       <h1 className={styles.counter_number}>
//                         {isVisible && (
//                           <SlotCounter
//                             value={
//                               element.number >= 1000
//                                 ? `${element.plus ? element.number / 1000 + "K+" : element.number / 1000 + "K"}`
//                                 : element.plus
//                                 ? `${element.number}+`
//                                 : element.number
//                             }
//                             duration={2}
//                             speed={20}
//                           />
//                         )}
//                       </h1>
//                       <p className={styles.fact_title}> {element.title}</p>
//                     </div>
//                   </div>
//                 );
//               })}
//             </div>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default FactsCounterSection;


import React from "react"; // əgər yoxdur

const FactsCounterSection = () => {
  return <div>Facts Counter Section</div>;
};

export default FactsCounterSection;