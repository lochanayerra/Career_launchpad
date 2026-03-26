const dsaState = {
  as: [
    [false, false, false], // Two Pointers: 3 problems
    [false, false, false], // Sliding Window: 3 problems
    [false, false, false], // Binary Search: 3 problems
    [false, false], // Kadane's: 2 problems
    [false, false], // Prefix Sum: 2 problems
  ],
  tg: [
    [false, false, false], // BFS & DFS: 3 problems
    [false, false, false], // BST: 3 problems
    [false, false], // LCA: 2 problems
    [false, false], // Dijkstra: 2 problems
    [false, false], // Topological: 2 problems
  ],
  dp: [
    [false, false], // Fibonacci: 2 problems
    [false, false], // Knapsack: 2 problems
    [false, false], // LCS: 2 problems
    [false, false], // Matrix Chain: 2 problems
  ],
};

const chkState = [false, false, false, false, false, false, false, false];

function switchTab(id) {
  document
    .querySelectorAll(".tab")
    .forEach((t) => t.classList.remove("active"));
  document
    .querySelectorAll(".panel")
    .forEach((p) => p.classList.remove("active"));
  event.target.classList.add("active");
  document.getElementById("panel-" + id).classList.add("active");
}

function toggleTopic(group, topicIndex) {
  const header = event.currentTarget;
  const problemsList = document.getElementById(
    `problems-${group}-${topicIndex}`,
  );

  header.classList.toggle("expanded");
  const isExpanded = header.classList.contains("expanded");

  if (isExpanded) {
    problemsList.style.display = "block";
  } else {
    problemsList.style.display = "none";
  }
}

function toggleProblem(group, topicIndex, problemIndex) {
  dsaState[group][topicIndex][problemIndex] =
    !dsaState[group][topicIndex][problemIndex];
  const checkElement = document.getElementById(
    `prob-${group}-${topicIndex}-${problemIndex}`,
  );
  checkElement.classList.toggle(
    "done",
    dsaState[group][topicIndex][problemIndex],
  );
  checkElement.textContent = dsaState[group][topicIndex][problemIndex]
    ? "✓"
    : "";

  updateTopicProgress(group, topicIndex);
  updateOverallProgress();
}

function updateTopicProgress(group, topicIndex) {
  const problems = dsaState[group][topicIndex];
  const solved = problems.filter(Boolean).length;
  const total = problems.length;
  const progressElement = document.getElementById(
    `progress-${group}-${topicIndex}`,
  );
  progressElement.textContent = `${solved}/${total} solved`;
}

function updateOverallProgress() {
  let totalSolved = 0;
  let totalProblems = 0;

  // Count all problems
  Object.values(dsaState).forEach((group) => {
    group.forEach((topic) => {
      totalProblems += topic.length;
      totalSolved += topic.filter(Boolean).length;
    });
  });

  const percentage = Math.round((totalSolved / totalProblems) * 100);
  document.getElementById("dsa-pct").textContent = percentage + "%";

  // Update progress bars for each category
  const asSolved = dsaState.as.flat().filter(Boolean).length;
  const tgSolved = dsaState.tg.flat().filter(Boolean).length;
  const dpSolved = dsaState.dp.flat().filter(Boolean).length;

  document.getElementById("bar-as").style.width = (asSolved / 13) * 100 + "%";
  document.getElementById("bar-tg").style.width = (tgSolved / 12) * 100 + "%";
  document.getElementById("bar-dp").style.width = (dpSolved / 8) * 100 + "%";

  document.getElementById("prog-as").textContent = asSolved + "/13";
  document.getElementById("prog-tg").textContent = tgSolved + "/12";
  document.getElementById("prog-dp").textContent = dpSolved + "/8";

  // Update checklist progress
  const chkD = chkState.filter(Boolean).length;
  document.getElementById("chk-pct").textContent =
    Math.round((chkD / 8) * 100) + "%";
}

function toggleChk(el) {
  const idx = parseInt(el.id.replace("c", ""));
  chkState[idx] = !chkState[idx];
  el.classList.toggle("done", chkState[idx]);
  el.textContent = chkState[idx] ? "✓" : "";
  updateOverallProgress();
}

function openLink(url) {
  window.open(url, "_blank");
}

// Career Path Switching
function switchCareer(careerType) {
  // Hide all career contents
  const careerContents = document.querySelectorAll(".career-content");
  careerContents.forEach((content) => content.classList.remove("active"));

  // Remove active class from all tabs
  const careerTabs = document.querySelectorAll(".career-tab");
  careerTabs.forEach((tab) => tab.classList.remove("active"));

  // Show selected career content
  const selectedContent = document.getElementById(careerType);
  if (selectedContent) {
    selectedContent.classList.add("active");
  }

  // Add active class to selected tab
  const selectedTab = document.querySelector(
    `[onclick="switchCareer('${careerType}')"]`,
  );
  if (selectedTab) {
    selectedTab.classList.add("active");
  }
}

// Initialize progress on page load
updateOverallProgress();

// Resume Upload and Analysis
document.addEventListener("DOMContentLoaded", function () {
  const resumeUpload = document.getElementById("resumeUpload");

  if (resumeUpload) {
    resumeUpload.addEventListener("change", function (e) {
      handleResumeUpload(e);
    });
  }
});

function handleResumeUpload(event) {
  const file = event.target.files[0];

  if (!file) return;

  // Check file size
  if (file.size > 5 * 1024 * 1024) {
    alert("File too large! Maximum 5MB allowed.");
    return;
  }

  // Read file
  const reader = new FileReader();
  reader.onload = function (e) {
    const content = e.target.result.toLowerCase();
    analyzeResume(content, file.name);
  };

  reader.readAsText(file, "UTF-8");
}

function analyzeResume(content, fileName) {
  const analysis = {
    atsChecks: [],
    improvements: [],
    recommendations: [],
  };

  // ATS Compatibility Checks
  const checks = [
    {
      key: "hasEmail",
      label: "Email address found",
      regex: /[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}/,
    },
    {
      key: "hasPhone",
      label: "Phone number found",
      regex: /\d{10}|\d{3}-\d{3}-\d{4}|\+\d{1,3}\s?\d+/,
    },
    {
      key: "hasGitHub",
      label: "GitHub profile linked",
      regex: /github|github\.com/i,
    },
    {
      key: "hasLinkedIn",
      label: "LinkedIn profile linked",
      regex: /linkedin|linkedin\.com/i,
    },
    {
      key: "hasEducation",
      label: "Education section found",
      regex: /education|bachelor|b\.?tech|degree/i,
    },
    {
      key: "hasSkills",
      label: "Skills section found",
      regex: /skills?|technical skills|technologies/i,
    },
    {
      key: "hasProjects",
      label: "Projects/Experience section found",
      regex: /projects?|experience|achievements/i,
    },
    {
      key: "noImages",
      label: "No embedded images detected",
      value: !content.includes("[image") && !content.includes("<<"),
    },
  ];

  checks.forEach((check) => {
    const passed =
      check.value !== undefined ? check.value : check.regex.test(content);
    analysis.atsChecks.push({
      label: check.label,
      passed: passed,
    });
  });

  // Improvement Areas
  const improvements = [
    {
      label: "Consider keyword matching",
      check: () =>
        !content.includes("python") &&
        !content.includes("java") &&
        !content.includes("javascript") &&
        !content.includes("react"),
      tip: "Add specific programming languages and frameworks to match job descriptions",
    },
    {
      label: "Quantify achievements",
      check: () =>
        !(
          content.match(
            /\d+%|\d+x|\d+\s*(ms|seconds|hours|days|requests|users|lines|files)/g,
          ) || []
        ).length > 3,
      tip: 'Use numbers and metrics: "Reduced load time by 40%", "Handled 10k+ users"',
    },
    {
      label: "Action verbs usage",
      check: () =>
        !/(developed|engineered|optimized|deployed|integrated|architected|designed|built)/i.test(
          content,
        ),
      tip: 'Use power words: Developed, Engineered, Optimized, Deployed, Integrated instead of "Worked on", "Helped"',
    },
    {
      label: "Tech stack clarity",
      check: () =>
        !/(c\+\+|java|python|javascript|react|node|sql|mongodb|aws|docker)/i.test(
          content,
        ),
      tip: "Clearly mention technologies: Python, React.js, Node.js, SQL, AWS, Docker, etc.",
    },
    {
      label: "Project links",
      check: () =>
        !(
          content.match(
            /github|gitlab|live|deployed|demo|link|https?:\/\//gi,
          ) || []
        ).length > 2,
      tip: "Include GitHub links, deployed project URLs, and live demos for your projects",
    },
  ];

  improvements.forEach((imp) => {
    if (imp.check()) {
      analysis.improvements.push({
        label: imp.label,
        tip: imp.tip,
      });
    }
  });

  // Smart Recommendations
  analysis.recommendations = generateRecommendations(content, analysis);

  // Display Analysis
  displayResumeAnalysis(analysis, fileName);
}

function generateRecommendations(content, analysis) {
  const recommendations = [];

  // Calculate ATS score
  const passedChecks = analysis.atsChecks.filter((c) => c.passed).length;
  const atsScore = Math.round((passedChecks / analysis.atsChecks.length) * 100);

  if (atsScore >= 80) {
    recommendations.push(
      "✓ Your resume has excellent ATS compatibility! Focus on content now.",
    );
  } else if (atsScore >= 60) {
    recommendations.push(
      "⚠️ Good ATS compatibility. Fix critical sections to improve parsing.",
    );
  } else {
    recommendations.push(
      "❌ Low ATS compatibility. Reformat using simple fonts and standard sections.",
    );
  }

  if (!content.includes("linkedin")) {
    recommendations.push(
      "Add your LinkedIn URL - recruiters verify credentials there.",
    );
  }

  if (!content.includes("github")) {
    recommendations.push(
      "Include your GitHub profile - it's your portfolio for technical roles.",
    );
  }

  if (content.length < 2000) {
    recommendations.push(
      "Resume might be too brief. Expand with GPA, coursework, or more project details.",
    );
  }

  if (content.length > 5000 && content.split("\n").length > 80) {
    recommendations.push(
      "Resume is lengthy. Trim it down to 1 page - recruiters scan, not read.",
    );
  }

  if (
    (content.match(/the|and|but/gi) || []).length >
    (content.match(/developed|built|optimized/gi) || []).length
  ) {
    recommendations.push("Use more action verbs instead of descriptive words.");
  }

  if (!content.includes(".pdf") && !content.includes(".docx")) {
    recommendations.push(
      "Save as PDF or DOCX for consistency across all ATS systems.",
    );
  }

  recommendations.push(
    "✓ Tip: Create two versions - beautiful design for manual submission, ATS-friendly for online portals.",
  );

  return recommendations;
}

function displayResumeAnalysis(analysis, fileName) {
  const analysisDiv = document.getElementById("resumeAnalysis");

  // ATS Checks
  const atsChecklist = analysis.atsChecks
    .map(
      (check) =>
        `<div style="margin-bottom: 6px; display: flex; align-items: center;">
      <span style="margin-right: 8px;">${check.passed ? "✓" : "✗"}</span>
      <span style="color: ${check.passed ? "var(--color-text-success)" : "var(--color-text-danger)"};">${check.label}</span>
    </div>`,
    )
    .join("");

  // Improvements
  const improvementsList =
    analysis.improvements.length > 0
      ? analysis.improvements
          .map(
            (imp) =>
              `<div style="margin-bottom: 8px; padding-bottom: 8px; border-bottom: 1px solid rgba(0,0,0,0.1);">
          <div style="font-weight: 500; margin-bottom: 4px;">⚡ ${imp.label}</div>
          <div style="font-size: 12px; color: var(--color-text-secondary);">${imp.tip}</div>
        </div>`,
          )
          .join("")
      : '<div style="color: var(--color-text-success);">✓ Great! No major improvement areas detected.</div>';

  // Recommendations
  const recommendationsList = analysis.recommendations
    .map(
      (rec) =>
        `<div style="margin-bottom: 6px; padding: 6px; background-color: rgba(25, 118, 210, 0.05); border-radius: 4px;">
      ${rec}
    </div>`,
    )
    .join("");

  document.getElementById("atsCheckList").innerHTML = atsChecklist;
  document.getElementById("improvementList").innerHTML = improvementsList;
  document.getElementById("recommendationList").innerHTML = recommendationsList;

  analysisDiv.style.display = "block";
  analysisDiv.scrollIntoView({ behavior: "smooth" });
}

// Mock Interview Questions Database
const mockInterviewQuestions = {
  faang: {
    coding: {
      easy: [
        {
          title: "Two Sum",
          description:
            "Given an array of integers nums and an integer target, return the indices of the two numbers that add up to target. You may assume that each input has exactly one solution, and you may not use the same element twice.",
          examples:
            "Input: nums = [2,7,11,15], target = 9\nOutput: [0,1]\nExplanation: nums[0] + nums[1] == 9, return [0, 1].",
          hints:
            "Use a hash map to store values and their indices for O(n) solution.",
          sampleAnswer:
            "def twoSum(nums, target):\n  seen = {}\n  for i, num in enumerate(nums):\n    complement = target - num\n    if complement in seen:\n      return [seen[complement], i]\n    seen[num] = i\n  return []",
        },
      ],
      medium: [
        {
          title: "Container With Most Water",
          description:
            "You are given an integer array height where height[i] represents the height of the bar i. Find two bars that together with the x-axis form a container that holds the most water. Maximize the area between two lines.",
          examples:
            "Input: height = [1,8,6,2,5,4,8,3,7]\nOutput: 49\nExplanation: The vertical lines are at indices 1 and 8, with heights 8 and 7.",
          hints:
            "Use two pointers approach: start from both ends and move the pointer pointing to the smaller height.",
          sampleAnswer:
            "def maxArea(height):\n  left, right = 0, len(height) - 1\n  maxArea = 0\n  while left < right:\n    area = min(height[left], height[right]) * (right - left)\n    maxArea = max(maxArea, area)\n    if height[left] < height[right]:\n      left += 1\n    else:\n      right -= 1\n  return maxArea",
        },
      ],
      hard: [
        {
          title: "Median of Two Sorted Arrays",
          description:
            "Given two sorted arrays nums1 and nums2, return the median of the two sorted arrays. The overall run time complexity should be O(log(min(m, n))).",
          examples:
            "Input: nums1 = [1,3], nums2 = [2]\nOutput: 2.0\nExplanation: merged array = [1,2,3] and median is 2.0",
          hints:
            "Use binary search on the smaller array. Ensure left partition has same or one more element than right.",
          sampleAnswer:
            "def findMedianSortedArrays(nums1, nums2):\n  if len(nums1) > len(nums2):\n    return findMedianSortedArrays(nums2, nums1)\n  # Binary search approach for O(log(min(m,n))) solution",
        },
      ],
    },
    behavioral: {
      easy: [
        {
          title: "Tell me about a time you faced a technical challenge",
          description:
            "Describe a situation where you encountered a difficult technical problem during a project. Use the STAR method: Situation, Task, Action, Result.",
          examples:
            "S: While building a web app, we had performance issues.\nT: I needed to optimize database queries.\nA: I analyzed slow queries, added indexes, and rewrote complex joins.\nR: Reduced page load time from 5s to 500ms.",
          hints:
            "Focus on the learning outcome. Show problem-solving and persistence.",
          sampleAnswer:
            "While working on [project], we faced [problem]. I took initiative by [action], which resulted in [measurable improvement]. This taught me [lesson].",
        },
      ],
      medium: [
        {
          title:
            "Describe a time you disagreed with a team member and how you resolved it",
          description:
            "Tell about a conflict at work and how you handled it professionally.",
          examples:
            "S: During code review, my colleague wanted to use a different tech stack.\nT: We needed to decide on the best approach.\nA: I suggested we compare both options, performance test them, and present findings.\nR: We chose the better solution and learned each other's perspectives.",
          hints:
            "Show maturity, communication, and focus on the technical/business outcome.",
          sampleAnswer:
            "I listened to their perspective, asked clarifying questions, and we found common ground based on requirements.",
        },
      ],
      hard: [
        {
          title: "Tell me about your greatest professional achievement",
          description:
            "Describe a significant accomplishment that showcases your skills and impact.",
          examples:
            "S: Our team's product was seeing high bounce rates.\nT: I was tasked with improving user experience.\nA: I led a 2-sprint project redesigning the UX and optimizing performance.\nR: Increased user retention by 35% and reduced bounce rate by 45%.",
          hints:
            "Use metrics. Show leadership, initiative, and business impact.",
          sampleAnswer:
            "I [action] which resulted in [quantifiable impact], demonstrating my [skill].",
        },
      ],
    },
  },
  startup: {
    coding: {
      medium: [
        {
          title: "Longest Substring Without Repeating Characters",
          description:
            "Given a string s, find the length of the longest substring without repeating characters.",
          examples:
            'Input: s = "abcabcbb"\nOutput: 3\nExplanation: The longest substring is "abc" with length 3.',
          hints:
            "Use sliding window with a hash map to track character positions.",
          sampleAnswer:
            "def lengthOfLongestSubstring(s):\n  char_index = {}\n  max_len = 0\n  left = 0\n  for right, char in enumerate(s):\n    if char in char_index and char_index[char] >= left:\n      left = char_index[char] + 1\n    char_index[char] = right\n    max_len = max(max_len, right - left + 1)\n  return max_len",
        },
      ],
    },
    behavioral: {
      medium: [
        {
          title: "Why do you want to join a startup?",
          description:
            "Explain your motivation for joining a startup over a larger company.",
          examples:
            "S: I love the idea of rapid iteration and impact.\nT: In a startup, I can wear multiple hats and see direct impact.\nA: I'm excited to contribute to building [product/feature] from ground up.\nR: Looking forward to learning fast in a dynamic environment.",
          hints: "Show enthusiasm, flexibility, and growth mindset.",
          sampleAnswer:
            "I'm attracted to the pace of innovation and the opportunity to make direct impact on the product and company growth.",
        },
      ],
    },
  },
  service: {
    coding: {
      easy: [
        {
          title: "Fibonacci Number",
          description:
            "Given an integer n, return the nth Fibonacci number. The Fibonacci numbers are defined as F(0) = 0, F(1) = 1, and F(n) = F(n-1) + F(n-2) for n > 1.",
          examples: "Input: n = 4\nOutput: 3\nExplanation: F(4) = 3",
          hints:
            "Use dynamic programming or memoization to avoid recalculating values.",
          sampleAnswer:
            "def fib(n):\n  if n <= 1:\n    return n\n  a, b = 0, 1\n  for _ in range(2, n + 1):\n    a, b = b, a + b\n  return b",
        },
      ],
    },
    behavioral: {
      easy: [
        {
          title: "Tell me about yourself",
          description:
            "Give a concise introduction of yourself, your background, and your interests.",
          examples:
            "I'm a B.Tech graduate in IT with a passion for software development. I have experience in [tech stack] and I'm eager to grow with [company].",
          hints:
            "Keep it under 2 minutes. Mention education, skills, and motivation.",
          sampleAnswer:
            "I'm a recent B.Tech grad from [college] with expertise in [skills]. I'm passionate about [interest] and excited to contribute to the team.",
        },
      ],
    },
  },
  fintech: {
    coding: {
      medium: [
        {
          title: "Two Sum - Less Than K",
          description:
            "Given an array nums of integers and integer k, return the maximum sum of two numbers from the array that are less than k.",
          examples:
            "Input: nums = [34,23,1,24,75,33,54,8], k = 60\nOutput: 58\nExplanation: 34 + 24 = 58",
          hints: "Sort the array and use two pointers approach.",
          sampleAnswer:
            "def twoSumLessThanK(nums, k):\n  nums.sort()\n  left, right = 0, len(nums) - 1\n  result = -1\n  while left < right:\n    total = nums[left] + nums[right]\n    if total < k:\n      result = max(result, total)\n      left += 1\n    else:\n      right -= 1\n  return result",
        },
      ],
    },
  },
};

let currentMockInterview = null;
let mockInterviewTimer = null;

function startMockInterview() {
  const company = document.getElementById("companySelect").value;
  const questionType = document.getElementById("questionTypeSelect").value;
  const difficulty = document.getElementById("difficultySelect").value;

  if (questionType === "system-design") {
    alert(
      "System Design practice coming soon! For now, try Coding or Behavioral questions.",
    );
    return;
  }

  const questions =
    mockInterviewQuestions[company]?.[questionType]?.[difficulty] || [];

  if (!questions || questions.length === 0) {
    alert(
      "Questions not available for this combination. Please try another option.",
    );
    return;
  }

  // Select random question
  currentMockInterview = {
    company,
    questionType,
    difficulty,
    question: questions[Math.floor(Math.random() * questions.length)],
    startTime: Date.now(),
    timeLimit: questionType === "coding" ? 2700 : 900, // 45 min for coding, 15 min for behavioral
  };

  document.getElementById("mockSelectPhase").style.display = "none";
  document.getElementById("mockSessionPhase").style.display = "block";
  document.getElementById("mockResultsPhase").style.display = "none";

  displayMockQuestion();
  startMockTimer();
}

function displayMockQuestion() {
  const q = currentMockInterview.question;
  document.getElementById("mockQuestion").innerHTML =
    `<strong>${q.title}</strong><br><br>${q.description}`;

  let examplesHTML = `<strong>Example:</strong><br><pre style="background: rgba(0,0,0,0.05); padding: 8px; border-radius: 4px; font-size: 12px;">${q.examples}</pre>`;
  examplesHTML += `<br><strong>💡 Hint:</strong> ${q.hints}`;

  document.getElementById("mockExamples").innerHTML = examplesHTML;
  document.getElementById("mockAnswer").value = "";
}

function startMockTimer() {
  const timeLimit = currentMockInterview.timeLimit;
  let timeRemaining = timeLimit;

  mockInterviewTimer = setInterval(() => {
    timeRemaining--;
    const minutes = Math.floor(timeRemaining / 60);
    const seconds = timeRemaining % 60;
    document.getElementById("mockTimer").textContent =
      `${minutes}:${seconds < 10 ? "0" : ""}${seconds}`;

    if (timeRemaining <= 0) {
      clearInterval(mockInterviewTimer);
      submitMockAnswer();
    }
  }, 1000);
}

function submitMockAnswer() {
  clearInterval(mockInterviewTimer);

  const answer = document.getElementById("mockAnswer").value.trim();
  const q = currentMockInterview.question;

  let feedback = `<div style="background: var(--color-background-info); padding: 12px; border-radius: var(--border-radius-md); margin-bottom: 12px;">
    <div style="font-weight: 600; color: var(--color-text-info); margin-bottom: 8px;">Sample Solution:</div>
    <pre style="background: rgba(0,0,0,0.1); padding: 12px; border-radius: 4px; font-size: 12px; overflow-x: auto; line-height: 1.4;">${q.sampleAnswer}</pre>
  </div>`;

  if (!answer) {
    feedback =
      `<div style="background: var(--color-background-warning); padding: 12px; border-radius: var(--border-radius-md); margin-bottom: 12px;">
      <div style="font-weight: 600; color: var(--color-text-warning); margin-bottom: 8px;">⏭️ Time's up or no answer submitted!</div>
      <p style="margin: 0; color: var(--color-text-primary); font-size: 13px;">Time: ${new Date(currentMockInterview.timeLimit * 1000).toISOString().substr(14, 5)} available</p>
    </div>` + feedback;
  } else {
    const isCodeValid =
      answer.includes("def ") ||
      answer.includes("function") ||
      answer.includes("public");
    const status = isCodeValid ? "✓ Code Submitted" : "⚠️ Code Verification";
    const statusColor = isCodeValid ? "success" : "warning";

    feedback =
      `<div style="background: var(--color-background-${statusColor}); padding: 12px; border-radius: var(--border-radius-md); margin-bottom: 12px;">
      <div style="font-weight: 600; color: var(--color-text-${statusColor}); margin-bottom: 8px;">${status}</div>
      <p style="margin: 0; color: var(--color-text-primary); font-size: 13px;">Your code structure looks good! Review the sample solution to compare approaches and optimize.</p>
    </div>` + feedback;
  }

  feedback += `<div style="background: var(--color-background-success); padding: 12px; border-radius: var(--border-radius-md);">
    <div style="font-weight: 600; color: var(--color-text-success); margin-bottom: 8px;">💡 Key Takeaways:</div>
    <ul style="list-style: none; padding: 0; margin: 0; font-size: 13px;">
      <li style="margin-bottom: 4px;">✓ Understand the problem constraints and requirements</li>
      <li style="margin-bottom: 4px;">✓ Discuss time and space complexity with interviewer</li>
      <li style="margin-bottom: 4px;">✓ Test edge cases before submitting</li>
      <li>✓ Practice communication while solving</li>
    </ul>
  </div>`;

  document.getElementById("mockFeedback").innerHTML = feedback;

  document.getElementById("mockSelectPhase").style.display = "none";
  document.getElementById("mockSessionPhase").style.display = "none";
  document.getElementById("mockResultsPhase").style.display = "block";
}

function skipQuestion() {
  clearInterval(mockInterviewTimer);
  alert("Question skipped. Try to practice more before your actual interview!");
  restartMockInterview();
}

function endMockInterview() {
  if (confirm("Are you sure you want to end this mock interview?")) {
    clearInterval(mockInterviewTimer);
    document.getElementById("mockSelectPhase").style.display = "block";
    document.getElementById("mockSessionPhase").style.display = "none";
    document.getElementById("mockResultsPhase").style.display = "none";
  }
}

function restartMockInterview() {
  document.getElementById("mockSelectPhase").style.display = "block";
  document.getElementById("mockSessionPhase").style.display = "none";
  document.getElementById("mockResultsPhase").style.display = "none";
  currentMockInterview = null;
  clearInterval(mockInterviewTimer);
}

// Initialize default career view
document.addEventListener("DOMContentLoaded", function () {
  // Set default career to SDE
  switchCareer("sde");
});
