// bill.js - რესტორნის ანგარიშის განაწილება მეგობრებს შორის

const billText = "87";
const friends = 4;
const wallet = 25;

// 1. ტექსტად მოსული ანგარიშის რიცხვად გადაყვანა Number()-ით
const bill = Number(billText);

// 2. ნაშთის და თითოეული მეგობრის მთელი წილის გამოთვლა %-ით
const leftover = bill % friends;
const share = (bill - leftover) / friends;

console.log("ანგარიში:", bill);
console.log("მეგობრების რაოდენობა:", friends);
console.log("თითოეულის წილი (მთელი):", share);
console.log("ნაშთი:", leftover);

// 3. ლუწ-კენტის შემოწმება %-ით და ===-ით
const isEvenFriends = friends % 2 === 0;
console.log("მეგობრების რაოდენობა ლუწია?", isEvenFriends);

// 4. ორი პირობის გაერთიანება &&-ით (საფულეში საკმარისი თანხაა და ანგარიში 0-ზე მეტია)
const canPay = wallet >= share && bill > 0;
console.log("საკმარისი თანხაა საფულეში და ანგარიში 0-ზე მეტია?", canPay);

// 5. Number("ten")-ის შემოწმება
console.log('Number("ten"):', Number("ten"));
// Number("ten") აბრუნებს NaN-ს (Not-a-Number), რადგან ტექსტი "ten"
// ვერ გადაიქცევა რიცხვად JavaScript-ის Number() ფუნქციის მიერ.
