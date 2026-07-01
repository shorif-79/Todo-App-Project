const todoInput = document.getElementById('todo-input');
const addBtn = document.getElementById('add-btn');
const todoList = document.getElementById('todo-list');

addBtn.addEventListener('click', function() {
    const taskText = todoInput.value;

    if (taskText === "") {
        alert("দয়া করে আগে কিছু লিখুন!");
        return;
    }

    // ১. নতুন li তৈরি করলাম
    const newLi = document.createElement('li');
    newLi.innerText = taskText;

    // ২. এবার জাভাস্ক্রিপ্ট দিয়ে একটা ডিলিট বাটন তৈরি করলাম
    const deleteBtn = document.createElement('button');
    deleteBtn.innerText = "Delete";
    deleteBtn.classList.add('delete-btn'); // CSS ক্লাস যুক্ত করলাম

    // ৩. এই ডিলিট বাটনে ক্লিক করলে কী হবে, সেই লজিক (Event Listener)
    deleteBtn.addEventListener('click', function() {
        // .remove() ফাংশন দিয়ে পুরো li লাইনটাকে ব্রাউজার থেকে মুছে ফেললাম!
        newLi.remove();
    });

    // ৪. ডিলিট বাটনটিকে li এর ভেতরে ঢুকিয়ে দিলাম
    newLi.appendChild(deleteBtn);

    // ৫. পুরো li-টিকে মূল তালিকায় (ul) যোগ করলাম
    todoList.appendChild(newLi);

    todoInput.value = "";
});
