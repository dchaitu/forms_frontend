import IconHover from "@/constants/iconHover";
import { CiCirclePlus } from "react-icons/ci";
import { BiSolidFileImport } from "react-icons/bi";
import { MdOutlineImage, MdOutlineTextFields } from "react-icons/md";
import { GoRows, GoVideo } from "react-icons/go";

const AddElementsTray = (props) => {
    const { addQuestion, addTitleAndDescription, addSection, addImage, addVideo, addImportQuestions } = props;
    const iconSize = 20;
    return (
        <div className="flex flex-col bg-white rounded-xl py-3 shadow-xl border border-gray-100 w-[50px] items-center gap-1 transition-all animate-fade-in">
            <div onClick={addQuestion} className="cursor-pointer hover:bg-gray-100 p-2 rounded-full transition-colors group">
                <IconHover icon={<CiCirclePlus size={24} className="text-gray-500 group-hover:text-brand-600 transition-colors" />} text="Add question" />
            </div>
            <div onClick={addImportQuestions} className="cursor-pointer hover:bg-gray-100 p-2 rounded-full transition-colors group">
                <IconHover icon={<BiSolidFileImport size={20} className="text-gray-500 group-hover:text-brand-600 transition-colors" />} text="Import questions" />
            </div>
            <div onClick={addImage} className="cursor-pointer hover:bg-gray-100 p-2 rounded-full transition-colors group">
                <IconHover icon={<MdOutlineTextFields size={20} className="text-gray-500 group-hover:text-brand-600 transition-colors" />} text="Add title and description" />
            </div>
            <div onClick={addTitleAndDescription} className="cursor-pointer hover:bg-gray-100 p-2 rounded-full transition-colors group">
                <IconHover icon={<MdOutlineImage size={20} className="text-gray-500 group-hover:text-brand-600 transition-colors" />} text="Add Image" />
            </div>
            <div onClick={addVideo} className="cursor-pointer hover:bg-gray-100 p-2 rounded-full transition-colors group">
                <IconHover icon={<GoVideo size={20} className="text-gray-500 group-hover:text-brand-600 transition-colors" />} text="Add video" />
            </div>
            <div onClick={addSection} className="cursor-pointer hover:bg-gray-100 p-2 rounded-full transition-colors group">
                <IconHover icon={<GoRows size={20} className="text-gray-500 group-hover:text-brand-600 transition-colors" />} text="Add section" />
            </div>
        </div>
    );
}
export default AddElementsTray