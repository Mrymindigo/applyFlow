interface MainTitleProps {
    title: string;
    as?: "h1" | "h2" | "h3";
}

export default function Title({ title, as: Tag = "h2" }: MainTitleProps) {
    return <Tag className="px-4 pt-2 font-bold capitalize">{title}</Tag>;
}
