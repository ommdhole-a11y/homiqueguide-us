import Link from "next/link";
import * as Icons from "lucide-react";
import { ArrowRight } from "lucide-react";

export default function FeatureGrid({ features, columns = 2 }) {
  const gridCols = {
    2: "sm:grid-cols-2",
    3: "sm:grid-cols-2 lg:grid-cols-3",
    4: "sm:grid-cols-2 lg:grid-cols-4",
  };

  return (
    <div className={`grid gap-6 ${gridCols[columns] || gridCols[2]}`}>
      {features.map((feature) => {
        const Icon = Icons[feature.icon] || Icons.Circle;
        const content = (
          <div className="card group h-full">
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary-light text-primary transition-colors group-hover:bg-primary group-hover:text-white">
              <Icon className="h-6 w-6" />
            </div>
            <h3 className="text-lg font-semibold text-heading">{feature.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              {feature.description}
            </p>
            {feature.href && (
              <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-primary">
                Learn more
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </span>
            )}
          </div>
        );

        return feature.href ? (
          <Link key={feature.title} href={feature.href} className="block">
            {content}
          </Link>
        ) : (
          <div key={feature.title}>{content}</div>
        );
      })}
    </div>
  );
}
