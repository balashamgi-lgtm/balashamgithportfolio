import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { useRef } from "react";
// import { Container, Type, Weight } from "lucide-react";
// import { i } from "vite/dist/node/chunks/moduleRunnerTransport";


const FONT_WEIGHTS = {
    subtitle:{min:100,max:400,default:100},
    title:{min:400,max:900,default:400}
}

const renderText = (text,className,baseWeight = 400) =>{
    return [...text].map((char,i)=>(
        <span 
        key={i}
        className={className}
        style={{ fontVariationSettings: `'wght' ${baseWeight}` }}
        >
            {char === " " ? "\u00A0" : char}
        </span>
    ));
};

const setupTextHover = (Container,Type)=>{
    if (!Container) return ()=>{};

    const letters = Container.querySelectorAll("span");

    const {min, max, default:base } = FONT_WEIGHTS[Type];

    const animateLatter = (letter,weight,duration = 0.25)=>{
        return gsap.to(letter,{
            duration,
            ease:"power2.out",
            fontVariationSettings: `'wght' ${weight}`,
        });
    };

    const handleMouseMove = (e) => {
        const {left} = Container.getBoundingClientRect();
        const mouseX = e.clientX - left;
        letters.forEach((letter)=>{
            const {left:l,width:w} = letter.getBoundingClientRect();
            const distance = Math.abs(mouseX - (l - left + w / 2));
            const intensity = Math.exp(-(distance ** 2) / 20000);
            animateLatter(letter, min + (max - min) * intensity);
        });
    };
    const handleMouseLeave = () => letters.forEach((letter)=>animateLatter(letter, base,0.3));

    Container.addEventListener("mousemove",handleMouseMove);
    Container.addEventListener("mouseleave",handleMouseLeave);

    return () =>{
        Container.removeEventListener("mousemove",handleMouseMove);
        Container.removeEventListener("mouseleave",handleMouseLeave);
    };
};

const Welcome = () => {
    const titleRef = useRef(null);
    const subtitleRef = useRef(null);

    useGSAP(()=>{
       const titleCleanup = setupTextHover(titleRef.current,"title");
       const subtitleCleanup = setupTextHover(subtitleRef.current,"subtitle");

       return () =>{
        subtitleCleanup();
        titleCleanup();
       };
    }, []);

  return (
    <section id="welcome">
      <h3 ref={subtitleRef}>
        {renderText(
            "Hey, I'm Bala Shamgith! to my",
            'text-3xl font-georama ',
            100
        )}
      </h3>
      <h1 ref={titleRef} className="mt-7">
        {renderText(
            "portfolio.",
            "text-8xl italic font-georama "
        )}
      </h1>
    </section>
  )
}

export default Welcome
