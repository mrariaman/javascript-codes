let isActive = true;
let contactNames = [];
let contactNumbers = [];

do {
  const userChoice = prompt(`
1) Add new user
2) Show users list
3) exit the program
Please select an action:\n
        `);

  switch (userChoice) {
    case "1":
      const newContactName = prompt("Enter the new contact name:");
      const newContactNumber = prompt("Enter the new contact number:");

      contactNames.push(newContactName);
      contactNumbers.push(newContactNumber);

      console.log("The new contact added to your list successfully.");
      break;
    case "2":
      if (contactNames.length === 0) {
        console.log("Contact names list is still empty !");
      } else if (contactNumbers.length === 0) {
        console.log("Contact numbers list is still empty !");
      } else {
        console.log("Current contact list:");
        for (let i = 0; i < contactNames.length; i++) {
          console.log(
            `${i + 1}) Name: ${contactNames[i]} \tPhone Number: ${contactNumbers[i]}`,
          );
        }
      }
      break;
    case "3":
      console.log("Exiting the program ...");
      isActive = false;
      break;
    default:
      console.log("Invalid data passed, try again.");
      isActive = false;
  }
} while (isActive);
