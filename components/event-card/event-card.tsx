import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { ArrowRight, Calendar, Clock, MapPin } from "lucide-react";
import Link from "next/link";

export interface EventCardProps {
    id: string;
    title: string;
    location: string;
    price: string;
    date: string;
    time: string;
    type: string;
    imageUrl: string;
}

export function EventCard({
    id,
    title,
    location,
    price,
    date,
    time,
    type,
    imageUrl,
}: EventCardProps) {
    return (
        <Card className="relative gap-0 py-0 rounded-2xl group hover:shadow-2xl transition-all duration-300 bg-zinc-950 text-white border border-zinc-800 hover:border-zinc-700 overflow-hidden">
            <div className="overflow-hidden rounded-t-2xl">
                <Link href={`/events/${id}`}>
                    <div className="w-full h-64">
                        <img
                            src={imageUrl}
                            alt={title}
                            className="w-full h-full object-cover rounded-t-2xl group-hover:brightness-50 group-hover:scale-110 transition duration-500 ease-out"
                        />
                    </div>
                </Link>

                <div className="absolute top-6 right-6 hidden p-3 bg-white text-black rounded-full group-hover:block transition-all shadow-lg">
                    <ArrowRight size={20} />
                </div>
            </div>

            <div className="p-6">
                <div className="flex justify-between gap-5 mb-6">
                    <div>
                        <Link href={`/events/${id}`}>
                            <h3 className="text-xl font-medium duration-300 group-hover:text-zinc-300">
                                {title}
                            </h3>
                        </Link>
                        <p className="text-sm font-normal text-zinc-400 mt-1 flex items-center gap-1">
                            <MapPin size={14} />
                            {location}
                        </p>
                    </div>

                    <Badge className="h-fit px-4 py-2 text-sm font-normal rounded-full bg-zinc-900 text-white border border-zinc-700">
                        {price}
                    </Badge>
                </div>

                <div className="flex text-zinc-300 pt-4 border-t border-zinc-800/50 mt-4">
                    <div className="flex flex-col gap-1 xs:pr-4 pr-6 border-e border-zinc-800">
                        <Calendar size={18} className="text-zinc-500" />
                        <p className="text-sm">{date}</p>
                    </div>

                    <div className="flex flex-col gap-1 xs:px-4 px-6 border-e border-zinc-800">
                        <Clock size={18} className="text-zinc-500" />
                        <p className="text-sm">{time}</p>
                    </div>

                    <div className="flex flex-col gap-1 xs:pl-4 pl-6">
                        <div className="h-[18px] flex items-center">
                            <span className="text-xs uppercase tracking-wider font-semibold text-zinc-500">Estilo</span>
                        </div>
                        <p className="text-sm font-medium">{type}</p>
                    </div>
                </div>
            </div>
        </Card>
    );
}