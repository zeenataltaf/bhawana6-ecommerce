import Image from "next/image";

interface Props {
 id: string;
 name: string;
 description: string;
 price: number;
 image: string;
}

export default function ProductCard({ name, description, price, image }: Props) {
 return (
  <div className="border rounded-lg p-4 shadow">
   <Image
    src={image}
    alt={name}
    width={300}
    height={200}
    className="rounded"
   />

   <h2 className="text-xl font-bold mt-3">{name}</h2>

   <p className="text-gray-600">{description}</p>

   <p className="font-semibold mt-2">Rs{price}</p>
  </div>
 );
}
