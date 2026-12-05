import { Container } from "../(component)/Container";
import { Flex } from "../(component)/Flex";
import Image from "next/image";
import Logo from "../(assets)/Logo.png";
import { MdStarRate } from "react-icons/md";
import Link from "next/link";
import { MdOutlineKeyboardArrowDown } from "react-icons/md";
const Announcement = () => {
  return (
    <>
      <div className="bg-[#111111] py-3">
        <Container>
          <Flex className="text-white justify-between text-[13px] font-medium font-dm">
            <p>EN · USD $</p>
            <div className="flex items-center gap-x-2">
              <MdStarRate className="text-[#D2F25C]" />
              <p>Free shipping on orders over $75 — The Linen Edit is here</p>
              <MdStarRate className="text-[#D2F25C]" />
            </div>
            <p>Track order · Help</p>
          </Flex>
        </Container>
      </div>
      <div className="bg-[#E2DDD2] py-5">
        <Container>
          <Flex className="justify-between">
            <Link href={"/"}>
              <Image
                src={Logo}
                width={77}
                height={44}
                alt="Picture of the author"
              />
            </Link>
            <div className="flex items-center gap-x-6 font-dm text-[15px] font-medium bg-white py-2.5 pl-2.5 pr-4 rounded-full">
              <Link
                className="bg-black py-2 px-4.5 text-white rounded-full"
                href={"./Shop"}
              >
                Shop
              </Link>
              <Link href={"./New"}>New In</Link>
              <div className="flex items-center">
                <Link href={"./Collection"}>Collection </Link>
                <MdOutlineKeyboardArrowDown />
              </div>
              <Link href={"/Journal"}>Journal</Link>
              <Link className="text-red-600" href={"/Sale"}>
                Sale
              </Link>
            </div>
          </Flex>
        </Container>
      </div>
    </>
  );
};

export default Announcement;
