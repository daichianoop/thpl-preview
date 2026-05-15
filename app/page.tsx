import Hero from '@/components/sections/Hero';
import About from '@/components/sections/About';
import Technology from '@/components/sections/Technology';
import Team from '@/components/sections/Team';
import Careers from '@/components/sections/Careers';
import Media from '@/components/sections/Media';
import Showcase from '@/components/sections/Showcase';
import Contact from '@/components/sections/Contact';

export default function Home() {
    return (
        <>
            <Hero />
            <About />
            <Media />
            <Technology />
            <Team />
            <Careers />
            <Contact />
        </>
    );
}