const input = document.querySelector('.text_field');
const button = document.querySelector('.btn-dark');
const tasklist = document.getElementById('task-list');

button.addEventListener('click', () => {
    const task = input.value.trim();
    if (task) {
        const li = document.createElement('li');
        li.className = "list-group-item d-flex justify-content-between align-items-center";

        li.innerHTML = `<span>${task}</span>
          <i class="bi bi-trash" style="cursor: pointer;"></i>`;

        const trash = li.querySelector('.bi-trash');
        trash.addEventListener('click', () => {
            li.remove();
        });

        tasklist.appendChild(li);

        input.value = '';
    }
});
