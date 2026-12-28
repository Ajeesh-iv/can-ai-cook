import heroImage from "@/assets/hero-food.jpg";

const Hero = () => (
  <section className="relative overflow-hidden">
    <div className="absolute inset-0">
      <img src={heroImage} alt="Fresh ingredients on rustic table" width={1920} height={1080} className="w-full h-full object-cover" />
      <div className="absolute inset-0 bg-foreground/60" />
    </div>
    <div className="relative container mx-auto px-6 py-32 md:py-44 text-center">
      <h1 className="font-display text-5xl md:text-7xl font-bold text-primary-foreground mb-6 leading-tight">
        The Complete<br />Cooking Guide
      </h1>
      <p className="font-body text-lg md:text-xl text-primary-foreground/80 max-w-2xl mx-auto mb-8">
        Master every ingredient — from leafy greens to exotic spices. 
        Practical tips, cooking methods, and storage advice for every food group.
      </p>
      <a href="#categories" className="inline-block bg-primary text-primary-foreground font-body font-semibold px-8 py-3 rounded-lg hover:opacity-90 transition-opacity">
        Explore Food Groups
      </a>
    </div>
  </section>
);

export default Hero;
