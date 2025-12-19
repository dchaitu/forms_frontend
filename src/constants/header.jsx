import HeaderIcons from "@/constants/headerIcons";
import FormActionsDropdown from "@/constants/formActionsDropdown";
import { NavLink, useNavigate, Link, useParams } from 'react-router-dom';
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Dialog, DialogTrigger } from "@/components/ui/dialog";
import PublishDialog from "@/constants/publishDialog";
import { useUser } from "@/context/UserContext";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { API_BASE_URL } from "@/constants/constants";

const Header = (props) => {
    console.log("header props ", props);
    const { formId, responseLink } = props;
    const { user } = useUser();

    const getNavLinkClass = ({ isActive }) => {
        const baseStyle = "px-4 py-3 text-sm font-medium border-b-2 transition-all duration-200 outline-none";
        const activeStyle = "text-brand-700 border-brand-600 bg-brand-50"
        const inactiveStyle = "text-gray-500 border-transparent hover:text-brand-600 hover:bg-gray-50"
        return isActive ? `${baseStyle} ${activeStyle}` : `${baseStyle} ${inactiveStyle}`;
    }
    const access_token = localStorage.getItem("access_token");
    const navigate = useNavigate();
    const handleCreateNewForm = async () => {
        try {
            const resp = await fetch(`${API_BASE_URL}/form/create/`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${access_token}`
                },
                body: JSON.stringify({
                    title: "New Form",
                    description: "New Form Description",
                }),
            });
            const data = await resp.json();
            console.log("Created new form: ", data);
            setTimeout(() => {
                navigate(`/${data.id}`);

            }, 500);
            if (!resp.ok) {
                throw new Error("Failed to create form");
            }
        }
        catch (error) {
            console.error("Error creating form: ", error);
        }

    }

    return (
        <div id="header" className="bg-white/90 backdrop-blur-sm border-b border-gray-200 sticky top-0 z-40 transition-shadow">
            <div className="flex flex-col">
                <div className="flex flex-1 justify-between items-center px-4 py-2">
                    <div className="flex flex-row items-center gap-3">
                        <Link to="/home">
                            <img src="/images/forms_logo.png" alt="forms_logo" className="w-9 h-9 hover:opacity-80 transition-opacity" />
                        </Link>

                        <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                                <div className="cursor-pointer hover:bg-gray-100 px-2 py-1 rounded transition-colors">
                                    <h1 className="text-gray-700 font-medium">Forms</h1>
                                </div>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent className="bg-white w-48 shadow-lg border-gray-100">
                                <DropdownMenuItem onSelect={handleCreateNewForm} className="cursor-pointer">
                                    Create New Form
                                </DropdownMenuItem>
                                <DropdownMenuItem className="cursor-pointer">
                                    <NavLink to="/responses" className="w-full">Dashboard</NavLink>
                                </DropdownMenuItem>
                                <DropdownMenuItem className="cursor-pointer">
                                    <NavLink to="/settings" className="w-full">Settings</NavLink>
                                </DropdownMenuItem>
                            </DropdownMenuContent>
                        </DropdownMenu>

                    </div>

                    <div className="flex justify-end items-center gap-3">
                        <HeaderIcons />
                        <Dialog>
                            <DialogTrigger asChild>
                                <button
                                    className={`${responseLink
                                        ? 'bg-white border border-brand-200 text-brand-700 hover:bg-brand-50'
                                        : 'bg-brand-600 text-white hover:bg-brand-700 shadow-md hover:shadow-brand-500/30'}
                                    rounded-md font-semibold
                                    px-6 py-2 text-xs transition-all duration-200 transform hover:-translate-y-0.5`}>
                                    {responseLink ? 'Published' : 'Publish'}
                                </button>
                            </DialogTrigger>
                            <PublishDialog formId={formId} responseLink={responseLink} />
                        </Dialog>

                        <FormActionsDropdown />
                        <DropdownMenu>
                            <DropdownMenuTrigger>
                                <Avatar className="h-9 w-9 border border-gray-200 cursor-pointer hover:ring-2 hover:ring-brand-200 transition-all">
                                    <AvatarImage src={user?.pic_url} alt={user?.username || 'User'} />
                                    <AvatarFallback className="bg-brand-100 text-brand-700">{user?.username?.charAt(0).toUpperCase() || 'U'}</AvatarFallback>
                                </Avatar>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end" className="bg-white">
                                <DropdownMenuItem onClick={() => {
                                    localStorage.removeItem("access_token");
                                    navigate("/login");
                                }}>
                                    Sign out
                                </DropdownMenuItem>
                            </DropdownMenuContent>
                        </DropdownMenu>
                    </div>
                </div>
                <div className="flex flex-grow justify-center border-t border-transparent">
                    <NavLink to={formId ? `/${formId}` : '/'} className={getNavLinkClass}>
                        Questions
                    </NavLink>
                    <NavLink to={formId ? `/responses/${formId}` : '/'} className={getNavLinkClass}>
                        Responses
                    </NavLink>
                    <NavLink to={formId ? `/settings/${formId}` : '/settings'} className={getNavLinkClass}>
                        Settings
                    </NavLink>
                </div>
            </div>
        </div>
    );
}
export default Header;