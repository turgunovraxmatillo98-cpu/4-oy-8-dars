// Uyga vazifa

// 1.  Bahosi 5, 4, 3 bo’lgan o’quvchilarni ismlaridan iborat massiv qaytaruvchi getNamesByGrade(students, grade) funksiya tuzing. (map, filter)

// 5 baho - (85 - 100)
// 4 baho - (70 - 85)
// 3 baho – (60 - 70)

// const students = [
//   { name: "Quincy", percent: 96 },
//   { name: "Jason", percent: 84 },
//   { name: "Alexis", percent: 100 },
//   { name: "Sam", percent: 65 },
//   { name: "Katie", percent: 90 },
//   { name: "Anna", percent: 75 },
// ];

// Output

// const students = [
//   { name: "Quincy", percent: 96, grade: 5 },
//   { name: "Jason", percent: 84, grade: 4 },
//   { name: "Alexis", percent: 100, grade: 5 },
//   { name: "Sam", percent: 65, grade: 3 },
//   { name: "Katie", percent: 90, grade: 5 },
//   { name: "Anna", percent: 75, grade: 4 },
// ];

// Input: getNamesByGrade(students, 5)
// Output: ['Quincy', 'Alexis', 'Katie']

function getNamesByGrade(students, grade) {
  return students
    .map(s => ({
      ...s,
      grade: s.percent >= 85 ? 5 : s.percent >= 70 ? 4 : s.percent >= 60 ? 3 : 0
    }))
    .filter(s => s.grade === grade)
    .map(s => s.name);
}

const students = [
  { name: "Quincy", percent: 96 },
  { name: "Jason", percent: 84 },
  { name: "Alexis", percent: 100 },
  { name: "Sam", percent: 65 },
  { name: "Katie", percent: 90 },
  { name: "Anna", percent: 75 },
];

console.log(getNamesByGrade(students, 5));
//========================================================

// 2.  Massivdagi bir xil so’zlar sonini hosil qiluvchi obyekt yarating. (reduce)

// Input: const animals = ['dog', 'chicken', 'cat', 'dog', 'chicken', 'chicken', 'rabbit'];
// Output: {
//     dog: 2,
//     chicken: 3,
//     cat: 1,
//     rabbit: 1
//  }

// const animals = ['dog', 'chicken', 'cat', 'dog', 'chicken', 'chicken', 'rabbit'];

// const result = animals.reduce((acc, item) => {
//   acc[item] = (acc[item] || 0) + 1;
//   return acc;
// }, {});

// console.log(result);
//===================================================================
// 3.  Massiv elementlari kvadratlaridan hosil bo’lgan massiv hosil qiling. (map)

// Input: [1, 2, 3, 4, 5]
// Output: [1, 4, 9, 16, 25]

// const arr = [1, 2, 3, 4, 5];

// const result = arr.map(n => n * n);

// console.log(result);
//====================================================================

// 4.  Massivdagi musbat sonlar yig’indisini hisoblang. (filter va reduce)

// Input: [ 1, -4, 12, 0, -3, 29, -150]
// Output: 42

// const arr = [1, -4, 12, 0, -3, 29, -150];

// const result = arr
//   .filter(n => n > 0)
//   .reduce((sum, n) => sum + n, 0);

// console.log(result);
//=====================================================

// 5.  Satrdagi so’zlarning bosh harflarini oling. (split, map, join)

// Input: 'George Raymond Richard Martin'
// Output: 'GRRM'

// const str = 'George Raymond Richard Martin';

// const result = str
//   .split(' ')
//   .map(word => word[1])
//   .join('');

// console.log(result);
//================================================

// 6.  Massivdagi eng yosh va eng qarilarni topib, ularni yoshlarini farqini toping. (sort).

// Input: [
// {name: 'John', age: 13},
// {name: 'Mark', age: 56},
// {name: 'Rachel', age: 45},
// {name: 'Nate', age: 67},
// {name: 'Jeniffer', age: 65}
// ];
// Output: 54

// const arr = [
//   { name: 'John', age: 13 },
//   { name: 'Mark', age: 56 },
//   { name: 'Rachel', age: 45 },
//   { name: 'Nate', age: 67 },
//   { name: 'Jeniffer', age: 65 }
// ];

// const sorted = arr.sort((a, b) => a.age - b.age);

// const result = sorted[sorted.length - 1].age - sorted[0].age;

// console.log(result);
//================================================================
// 7.  N ta elementdan iborat massiv berilgan.
// Massiv elementlari orasidan juftlarini va toqlarini o'z ichiga oladigan massivlar hosil qilinsin. (filter)

// const arr = [1, 2, 3, 4, 5, 6, 7, 8];

// const juft = arr.filter(n => n % 2 === 0);
// const toq = arr.filter(n => n % 2 !== 0);

// console.log(juft);
// console.log(toq);
//=======================================================================
// 8.  N ta elementdan iborat massiv berilgan. Massiv elementlari orasidan bir xil qiymatga ega bo’lganlarini o’chiruvchi dastur tuzilsin. Faqat birinchi uchragani qoldirilsin. (reduce)

// const arr = [1, 2, 3, 2, 4, 1, 5, 3];

// const result = arr.reduce((acc, item) => {
//   if (!acc.includes(item)) {
//     acc.push(item);
//   }
//   return acc;
// }, []);

// console.log(result);
//===================================================

// 9. Products massivini id, name, price, rating va discount bo'yicha sortlash; (sort)

// const products = [
//   { id: 1, name: 'Laptop', price: 1200, rating: 4.5, discount: 10 },
//   { id: 2, name: 'Phone', price: 800, rating: 4.7, discount: 5 },
//   { id: 3, name: 'Tablet', price: 500, rating: 4.2, discount: 15 },
//   { id: 4, name: 'Monitor', price: 300, rating: 4.3, discount: 20 }
// ];

// const byPrice = [...products].sort((a, b) => a.price - b.price);
// const byRating = [...products].sort((a, b) => b.rating - a.rating);
// const byDiscount = [...products].sort((a, b) => b.discount - a.discount);

// console.log(byPrice);
// console.log(byRating);
// console.log(byDiscount);
//=========================================================

// 10. Rating bo'yicha eng kuchli product topilsin. (sort)

// const products = [
//   { id: 1, name: 'Laptop', price: 1200, rating: 4.5, discount: 10 },
//   { id: 2, name: 'Phone', price: 800, rating: 4.7, discount: 5 },
//   { id: 3, name: 'Tablet', price: 500, rating: 4.2, discount: 15 },
//   { id: 4, name: 'Monitor', price: 300, rating: 4.3, discount: 20 }
// ];

// const topProduct = [...products].sort((a, b) => b.rating - a.rating)[0];

// console.log(topProduct);