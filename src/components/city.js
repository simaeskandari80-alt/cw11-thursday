import { Base_Url } from "../constant/base";
import { El } from "../utils/el";

export function Cratelist() {
	async function GetAllUsers() {
		const Users = await fetch(`${Base_Url}users`);
		console.log(Users.Response);
		return Users.Response;
	}
	GetAllUsers();
	return El({
		element: "ul",
		className: "flex",
		children: [
			El({
				element: "li",
				className: "text",
			}),
		],
	});
}
