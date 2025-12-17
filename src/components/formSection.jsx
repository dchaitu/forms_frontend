import IconHover from "@/constants/iconHover";
import {BiCollapseVertical} from "react-icons/bi";
import {BsThreeDotsVertical} from "react-icons/bs";
import {useEffect, useRef, useState} from "react";
import {API_BASE_URL} from "@/constants/constants";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuGroup,
    DropdownMenuItem,
    DropdownMenuTrigger
} from "@/components/ui/dropdown-menu";
import MoveSection from "@/components/moveSection";
import ConfirmDelete from "@/components/deleteSection";
import SectionNavigation from "@/components/sectionNavigation";


const FormSection = (props) => {
    const {isSelected, formId, title, description, sectionId: initialSectionId, showMove, setShowMove,formData, handleSaveReorder, onNavigate} = props;
    const [sectionName, setSectionName] = useState(title || "Untitled Section");
    const [sectionDescription, setSectionDescription] = useState(description);

    const [sectionId, setSectionId] = useState(initialSectionId);
    const [showDelete, setShowDelete] = useState(false);
    const placeholderSectionDescription = "Section Description";

    const handleNavigation = (target) => {
        if(onNavigate) {
            onNavigate(sectionId, target)
        }
    }


    useEffect(() => {
        if (title) setSectionName(title);
        if (description) setSectionDescription(description);
        if(initialSectionId) setSectionId(initialSectionId)
    }, [title, description, initialSectionId]);

    const ref = useRef();
    const sectionOptions = ["Duplicate Section", "Move Section","Delete Section","Merge with above"]
    const saveFormSection = async () => {
        try {
            const isUpdate = !!sectionId;
            console.log("Current section id is ", sectionId)
            console.log("isUpdate ", isUpdate)
            const url = isUpdate ? `${API_BASE_URL}/section` : `${API_BASE_URL}/section/create`;
            const method = isUpdate ? 'PUT' : 'POST';
            const updateBody = {
                title: sectionName,
                description: sectionDescription,
                section_id: parseInt(sectionId),
            }
            const createBody = {
                title: sectionName,
                description: sectionDescription,
                form_id: parseInt(formId),
            }
            const responseBody = isUpdate? updateBody : createBody;
            const access_token = localStorage.getItem("access_token");
            const resp = await fetch(url,
                {
                    method: method,
                    headers: {
                        'Content-Type': 'application/json',
                        'Authorization': `Bearer ${access_token}`
                    },
                    body: JSON.stringify(responseBody),
                })
            const response = await resp.json();
            if (!isUpdate && response.id) {
                setSectionId(response.id);
            }
        }
        catch (error) {
            console.error('Error saving form header:', error);
        }

    }

    const moveSection = (sectionOption)=> {
        if(sectionOption ==="Move Section")
        {
            setShowMove(true);
            console.log("Moving Section")
        }
    }
    const deleteSection = (sectionOption) => {
        if (sectionOption === "Delete Section") {
            setShowDelete(true);
        }
    };

    const confirmDeleteSection = async () => {
        if (props.onDelete) {
            await props.onDelete(sectionId);
        }
        setShowDelete(false);
    };


    return (

        <div ref={ref} className="mx-auto" >
            <div className="flex flex-col p-6 bg-white rounded-xl my-4 shadow-sm border border-gray-200 border-t-8 border-t-brand-600 focus:outline-none transition-shadow hover:shadow-md" tabIndex="0">
                <div className="flex flex-col gap-2 mb-4">
                    <input
                        placeholder="Untitled Section"
                        value={sectionName}
                        onChange={(e) => setSectionName(e.target.value)}
                        className="w-full text-2xl font-semibold p-2 border-b-2 border-transparent focus:border-brand-600 focus:bg-gray-50 outline-none transition-colors rounded-t"
                    />
                    <input
                        placeholder={placeholderSectionDescription}
                        value={sectionDescription}
                        onChange={(e) => setSectionDescription(e.target.value)}
                        className="w-full text-sm text-gray-600 p-2 border-b border-transparent focus:border-gray-200 outline-none transition-colors"
                    />
                </div>
                {isSelected && (
                    <div className="flex items-center justify-end w-full border-t border-gray-100 pt-3 gap-2">
                        <button onClick={saveFormSection}
                            className="bg-brand-600 hover:bg-brand-700 text-white px-6 py-2 rounded-md font-medium text-sm transition-colors shadow-sm"
                        >
                            Save
                        </button>
                        <IconHover icon={<BiCollapseVertical
                            size={20} className="text-gray-500 hover:text-gray-700 transition-colors" />} text="Collapse section" />
                        <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                                <button className="p-2 rounded-full hover:bg-gray-100 transition-colors cursor-pointer">
                                    <IconHover icon={<BsThreeDotsVertical size={20} className="text-gray-500" />} text="More" />
                                </button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent className="bg-white">
                                <DropdownMenuGroup>
                                    {
                                        sectionOptions.map((option, index) => (
                                            <DropdownMenuItem key={index} className="p-3 cursor-pointer" onClick={() => {
                                                moveSection(option)
                                                deleteSection(option)
                                            }}>
                                                {option}
                                            </DropdownMenuItem>
                                        ))
                                    }
                                </DropdownMenuGroup>

                            </DropdownMenuContent>
                        </DropdownMenu>
                    </div>
                )}
                {
                    showMove && (
                        <MoveSection
                            sections={formData.sections}
                            onClose={() => setShowMove(false)}
                            onSave={handleSaveReorder}
                        />
                    )
                }
                {showDelete && (
                    <ConfirmDelete
                        title="Delete questions and section?"
                        message="Deleting a section also deletes the questions and responses it contains.
                    To preserve the questions, choose Merge section up from the section options."
                        onConfirm={confirmDeleteSection}
                        onCancel={() => setShowDelete(false)}
                    />
                )}
            </div>
            {isSelected && formData?.sections?.length > 1 && (
                <SectionNavigation
                    sections={formData.sections}
                    currentSectionId={sectionId}
                    onNavigate={handleNavigation}
                />
            )
            }
        </div>


    )
}

export default FormSection