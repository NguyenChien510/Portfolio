import { ArrowRight, ExternalLink, Github } from "lucide-react";
import project1Image1 from "../assets/projects/project1.png";
import project1Image2 from "../assets/projects/project2.png";
import project1Image3 from "../assets/projects/project3.jfif";

const projects = [
  {
    id: 1,
    title: "Laptop Store",
    description:
      "A modern e-commerce web application for buying and selling laptops, featuring user authentication, product management, and a responsive design.",
    image: project1Image1,
    tags: ["ReactJS", "Tailwind", "ExpressJS", "MySQL", "shadcn"],
    githubUrl: "https://github.com/NguyenChien510/LaptopShop",
  },
  {
    id: 2,
    title: "E-Commerce Website",
    description:
      "A comprehensive multi-category e-commerce platform with complete shopping features, order management, and product rating system.",
    image: project1Image2,
    tags: ["HTML-CSS-JS", "Spring Boot", "MySQL"],
    githubUrl: "https://github.com/NguyenChien510/E-Commerce-Website-Project",
  },
  {
    id: 3,
    title: "Social Network",
    description:
      "A platform for users to connect, share, and collaborate on various topics.",
    image: project1Image3,
    tags: ["HTML-CSS-JS", "Django", "MySQL"],
    githubUrl: "https://github.com/NguyenChien510/SocialNetwork_Django",
  },
];

export const ProjectsSection = () => {
  return (
    <section id="projects" className="py-24 px-4 relative">
      <div className="container mx-auto max-w-5xl">
        <h2 className="text-3xl md:text-4xl font-bold mb-4 text-center">
          {" "}
          Featured <span className="text-primary"> Projects </span>
        </h2>

        <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
          Here are some of my recent projects. Each project was carefully
          crafted with attention to detail, performance, and user experience.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, key) => (
            <div
              key={key}
              className="group bg-card rounded-lg overflow-hidden shadow-xs card-hover flex flex-col"
            >
              {/* Image */}
              <div>
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-auto object-contain"
                />
              </div>

              {/* Content */}
              <div className="p-6 flex flex-col flex-1">
                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-4 line-clamp-2 max-h-14 overflow-hidden">
                  {project.tags.map((tag, idx) => (
                    <span
                      key={idx}
                      className="px-2 py-1 text-xs font-medium border rounded-full bg-secondary text-secondary-foreground"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Title + Description */}
                <div className="flex-1">
                  <h3 className="text-xl font-semibold mb-1">
                    {project.title}
                  </h3>
                  <p className="text-muted-foreground text-sm mb-4 line-clamp-3">
                    {project.description}
                  </p>
                </div>

                {/* Links luôn ở dưới cùng */}
                <div className="mt-auto flex justify-between items-center pt-4 border-t">
                  <div className="flex space-x-3">
                    {project.demoUrl && (
                      <a
                        href={project.demoUrl}
                        target="_blank"
                        className="text-foreground/80 hover:text-primary transition-colors duration-300"
                      >
                        <ExternalLink size={20} />
                      </a>
                    )}
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        className="text-foreground/80 hover:text-primary transition-colors duration-300"
                      >
                        <Github size={20} />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <a
            className="cosmic-button w-fit flex items-center mx-auto gap-2"
            target="_blank"
            href="https://github.com/NguyenChien510"
          >
            Check My Github <ArrowRight size={16} />
          </a>
        </div>
      </div>
    </section>
  );
};
