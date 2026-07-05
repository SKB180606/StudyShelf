const courseSelect = document.getElementById("course");
const semesterSelect = document.getElementById("semester");
const collegeSelect = document.getElementById("college");

const semestersByCourse = {
  bcom: ["Semester 1", "Semester 2", "Semester 3", "Semester 4", "Semester 5", "Semester 6"],
  bsc: ["Semester 1", "Semester 2", "Semester 3", "Semester 4", "Semester 5", "Semester 6"],
  ba: ["Semester 1", "Semester 2", "Semester 3", "Semester 4", "Semester 5", "Semester 6"],
  bms: ["Semester 1", "Semester 2", "Semester 3", "Semester 4", "Semester 5", "Semester 6"],
  economics: ["Semester 1", "Semester 2", "Semester 3", "Semester 4", "Semester 5", "Semester 6"],
  cs: ["Semester 1", "Semester 2", "Semester 3", "Semester 4", "Semester 5", "Semester 6"]
};

const duColleges = [
  "Aditi Mahavidyalaya",
  "Acharya Narendra Dev College",
  "Aryabhatta College",
  "Atma Ram Sanatan Dharma College",
  "Ayurvedic and Unani Tibbia College",
  "Bhagini Nivedita College",
  "Bharati College",
  "College of Art",
  "College of Vocational Studies",
  "Daulat Ram College",
  "Deen Dayal Upadhyaya College",
  "Delhi College of Arts and Commerce",
  "Deshbandhu College",
  "Dyal Singh College",
  "Dyal Singh Evening College",
  "Gargi College",
  "Hansraj College",
  "Hindu College",
  "Indira Gandhi Institute of Physical Education and Sports Sciences",
  "Indraprastha College for Women",
  "Institute of Home Economics",
  "Janki Devi Memorial College",
  "Jesus and Mary College",
  "Kalindi College",
  "Kamala Nehru College",
  "Keshav Mahavidyalaya",
  "Kirori Mal College",
  "Lady Hardinge Medical College",
  "Lady Irwin College",
  "Lady Shri Ram College for Women",
  "Lakshmibai College",
  "Maharaja Agrasen College",
  "Maitreyi College",
  "Mata Sundri College for Women",
  "Maulana Azad Institute of Dental Sciences",
  "Maulana Azad Medical College",
  "Miranda House",
  "Motilal Nehru College",
  "Motilal Nehru College (Evening)",
  "P.G.D.A.V. College",
  "P.G.D.A.V. College (Evening)",
  "Rajdhani College",
  "Rajkumari Amrit Kaur College of Nursing",
  "Ram Lal Anand College",
  "Ramanujan College",
  "Ramjas College",
  "Satyawati College",
  "Satyawati College (Evening)",
  "School of Open Learning",
  "Shaheed Bhagat Singh College",
  "Shaheed Bhagat Singh College (Evening)",
  "Shaheed Rajguru College of Applied Sciences for Women",
  "Shaheed Sukhdev College of Business Studies",
  "Shivaji College",
  "Shri Ram College of Commerce",
  "Shyam Lal College",
  "Shyam Lal College (Evening)",
  "Sri Aurobindo College",
  "Sri Aurobindo College (Evening)",
  "Sri Guru Gobind Singh College of Commerce",
  "Sri Guru Nanak Dev Khalsa College",
  "Sri Guru Tegh Bahadur Khalsa College",
  "Sri Venkateswara College",
  "St. Stephen's College",
  "Swami Shraddhanand College",
  "Vivekananda College",
  "Zakir Husain Delhi College",
  "Zakir Husain Delhi College (Evening)"
];

function loadColleges() {
  duColleges.forEach((college) => {
    const option = document.createElement("option");
    option.value = college;
    option.textContent = college;
    collegeSelect.appendChild(option);
  });
}

courseSelect.addEventListener("change", function () {
  const selectedCourse = this.value;

  semesterSelect.innerHTML = "";

  if (!selectedCourse) {
    semesterSelect.disabled = true;
    const option = document.createElement("option");
    option.value = "";
    option.textContent = "First choose course";
    semesterSelect.appendChild(option);
    return;
  }

  semesterSelect.disabled = false;

  const defaultOption = document.createElement("option");
  defaultOption.value = "";
  defaultOption.textContent = "Select semester";
  semesterSelect.appendChild(defaultOption);

  semestersByCourse[selectedCourse].forEach((semester) => {
    const option = document.createElement("option");
    option.value = semester;
    option.textContent = semester;
    semesterSelect.appendChild(option);
  });
});

loadColleges();