import { El } from "../utils/el";
export function Form() {
	function add() {
		let userName = document.getElementById("userName").value;
		let email = document.getElementById("email").value;
		let remember = document.getElementById("remember").value;
		// if (remember) {
		// 	localStorage.setItem("userName", userName);
		// } else {
		// 	sessionStorage.setItem("userName", userName);
		// }

		console.log(
			"userName:" + userName,
			"\n email:" + email,
			"\n remember:" + remember
		);
	}
	return El({
		element: "form",
		className:
			"flex flex-col items-center justify-center w-[40%] bg-red-700 gap-2 p-4",
		children: [
			El({
				element: "label",
				innerHTML: "userName",
				className: "text-white w-full text-start",
			}),
			El({
				element: "input",
				type: "text",
				className: "border border-gray-500 rounded-lg p-2 w-full bg-white",
				placeholder: "enter userName",
				id: "userName",
			}),
			El({
				element: "lable",
				innerHTML: "Email",
				className: "text-white w-full text-start",
			}),
			El({
				element: "input",
				className: "border border-gray-500 rounded-lg p-2 w-full bg-white",
				placeholder: "enter Email",
				id: "email",
			}),
			El({
				element: "div",
				className: "flex flex-row-reverse justify-center items-center gap-1",
				children: [
					El({
						element: "lable",
						innerHTML: "Remember Me",
						className: "text-white",
					}),
					El({
						element: "input",
						type: "checkbox",
						id: "remember",
						// value: false,
						eventListener: [
							{
								event: "click",
								callback: (e) => {
									console.log(e.target.value);
								},
							},
						],
					}),
				],
			}),
			El({
				element: "button",
				innerHTML: "submit",
				className: "bg-white rounded-lg p-2 w-full",
				eventListener: [
					{
						event: "click",
						callback: (e) => {
							e.preventDefault();
							add();
						},
					},
				],
			}),
		],
	});
}
