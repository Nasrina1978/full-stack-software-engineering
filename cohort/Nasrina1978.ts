interface CohortMember {
  name: string;
  location: string;
  goals: string[];
  githubUrl?: string;
}

const member: CohortMember = {
  name: "Nasro Mohamed Ali",
  location: "Ifo refugee camp, Dadaab, Kenya",
  goals: [
    "Become a full-stack software engineer",
    "Build real projects that help my community",
    "Get a tech job and keep growing"
  ],
  githubUrl: "https://github.com/Nasrina1978"
};

function introduce(member: CohortMember): string {
  return `Hi, I'm ${member.name} from ${member.location}. My goals are: ${member.goals.join(", ")}.`;
}

console.log(introduce(member));