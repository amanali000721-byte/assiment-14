// Question-no-1
let books = [
  "Urdu",
  "English",
  "Math",
  "Islamiat",
  "Physics",
  "Chemistry",
  "Computer",
  "Biology",
];

let choice = prompt(
  "Choose an option:\n" +
    "1. Issue Book\n" +
    "2. Return Book\n" +
    "3. Search Book\n" +
    "4. Show All Books",
);

if (choice === "1") {
  let bookName = prompt("Enter book name to issue:");
  let index = books.indexOf(bookName);

  if (index !== -1) {
    books.splice(index, 1);
    alert("Book Issued Successfully");
  } else {
    alert("Book Not Available");
  }
} else if (choice === "2") {
  let bookName = prompt("Enter book name to return:");
  books.push(bookName);
  alert("Book Returned Successfully");
} else if (choice === "3") {
  let bookName = prompt("Enter book name to search:");
  if (books.includes(bookName)) {
    alert("Book exists in the library");
  } else {
    alert("Book does not exist");
  }
} else if (choice === "4") {
  let list = "";
  for (let i = 0; i < books.length; i++) {
    list += i + 1 + ". " + books[i] + "\n";
  }
  alert(list);
} else {
  alert("Invalid choice");
}
// Question-no-2

let secret = Math.floor(Math.random() * 20) + 1;
let win = false;

for (let i = 1; i <= 5; i++) {
  let guess = Number(prompt("Guess the number (1 to 20):"));

  if (guess === secret) {
    alert("Congratulations! You Won.");
    alert("Attempts used: " + i);
    win = true;
    break;
  }
}

if (win === false) {
  alert("Better Luck Next Time.");
  alert("Correct number: " + secret);
  alert("Attempts used: 5");
}

// Question-no-3
let seats = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15];
let booked = [];

choice = prompt("1. Book Seat\n2. Cancel Booking\n3. Show Available Seats");

if (choice == 1) {
  let num = Number(prompt("Seat number:"));
  let i = seats.indexOf(num);

  if (i != -1) {
    seats.splice(i, 1);
    booked.push(num);
    alert("Booked");
  } else {
    alert("Seat Already Booked.");
  }
} else if (choice == 2) {
  let num = Number(prompt("Seat number:"));
  let i = booked.indexOf(num);

  if (i != -1) {
    booked.splice(i, 1);
    seats.push(num);
    alert("Cancelled");
  }
} else if (choice == 3) {
  alert(seats);
}

alert("Available: " + seats + "\nBooked: " + booked);
