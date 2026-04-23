import {
    FaFacebookF,
    FaXTwitter,
    FaYoutube,
    FaInstagram,
    FaLinkedinIn
} from "react-icons/fa6";

export default function SocialFooter() {
    return (
        <div className="bg-black text-white py-4 flex justify-center gap-6 text-xl">

            <a
                href="https://www.facebook.com/people/Advance-Life-Aqua/61581276142528/"
                target="_blank"
                rel="noopener noreferrer"
            >
                <FaFacebookF className="hover:text-blue-500 cursor-pointer" />
            </a>

            <a
                href="https://twitter.com/yourpage"
                target="_blank"
                rel="noopener noreferrer"
            >
                <FaXTwitter className="hover:text-gray-400 cursor-pointer" />
            </a>

            <a
                href="https://www.youtube.com/@AdvanceLifeAqua"
                target="_blank"
                rel="noopener noreferrer"
            >
                <FaYoutube className="hover:text-red-500 cursor-pointer" />
            </a>

            <a
                href="https://www.instagram.com/advanceaquatechindia/"
                target="_blank"
                rel="noopener noreferrer"
            >
                <FaInstagram className="hover:text-pink-500 cursor-pointer" />
            </a>

            <a
                href="https://linkedin.com/in/yourprofile"
                target="_blank"
                rel="noopener noreferrer"
            >
                <FaLinkedinIn className="hover:text-blue-400 cursor-pointer" />
            </a>

        </div>
    );
}