type Props = {
  title: string;
  description: string;
};

export default function SystemLayer({ title, description }: Props) {
  return (
    <div className="relative pl-6 surface">

      {/* Continuity line */}
      <div className="absolute left-0 top-0 bottom-0 w-px bg-white/8" />

      <div className="py-3">
        <h3 className="text-[0.9rem] font-medium tracking-wide text-neutral-200 interactive">
          {title}
        </h3>

        <p className="mt-1.5 text-sm text-neutral-400 leading-relaxed max-w-[42ch]">
          {description}
        </p>
      </div>

    </div>
  );
}
