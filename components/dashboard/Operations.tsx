import { Icon, type IconName } from "@/components/ui/Icon";
import { LogoMark } from "@/components/brand/Logo";
const jobs = [
  ["1048", "Oakleigh Kitchens", "Installation", "Scheduled", "$5,460"],
  ["1047", "Parkside Build", "Joinery", "In progress", "$12,800"],
  ["1046", "Coastal Interiors", "Site measure", "Completed", "$2,350"],
];
const rail: IconName[] = [
  "grid",
  "briefcase",
  "calendar",
  "users",
  "file",
  "receipt",
  "growth",
];
const colours = ["#2463e8", "#e58a38", "#169676"];
export function Operations() {
  return (
    <figure
      className="operations"
      aria-label="Illustrative job dashboard with 24 jobs, a monthly revenue chart and recent work"
    >
      <div className="workspace" aria-hidden="true">
        <div className="rail">
          <LogoMark idSuffix="work" size={36} />
          {rail.map((name) => (
            <Icon name={name} key={name} />
          ))}
          <Icon name="settings" />
        </div>
        <div className="workmain">
          <div className="workhead">
            <b>Operations overview</b>
            <span>Example data</span>
            <Icon name="bell" />
            <strong>JS</strong>
          </div>
          <div className="workstats">
            {["Active jobs", "Quotes pending", "Awaiting payment"].map(
              (v, i) => (
                <div key={v}>
                  <Icon name={rail[[1, 4, 5][i]]} />
                  <span>
                    {v}
                    <b>{["24", "8", "$18,640"][i]}</b>
                  </span>
                </div>
              ),
            )}
          </div>
          <div className="charts">
            <div>
              <b>Revenue</b>
              <small>Last 6 months ⌄</small>
              <svg viewBox="0 0 330 130" role="presentation">
                {[0, 1, 2, 3, 4].map((i) => (
                  <g key={i}>
                    <text x={0} y={13 + i * 23} fill="#526784" fontSize="10">
                      {i === 4 ? "$0" : "$" + (80 - 20 * i) + "k"}
                    </text>
                    <path
                      d={`M33 ${10 + i * 23}H325`}
                      stroke="#dfe6f2"
                      strokeDasharray="3 2"
                    />
                  </g>
                ))}
                <path
                  d="M37 84 90 62 145 70 202 37 258 45 316 13V102H37Z"
                  fill="#e1edff"
                />
                <path
                  d="M37 84 90 62 145 70 202 37 258 45 316 13"
                  fill="none"
                  stroke="#2463e8"
                  strokeWidth="3.2"
                  strokeLinejoin="round"
                />
                {["Jul", "Aug", "Sep", "Oct", "Nov", "Dec"].map((v, i) => (
                  <g key={v}>
                    <circle
                      cx={[37, 90, 145, 202, 258, 316][i]}
                      cy={[84, 62, 70, 37, 45, 13][i]}
                      r={3.6}
                      fill="white"
                      stroke="#2463e8"
                      strokeWidth="2.5"
                    />
                    <text x={30 + i * 55} y={122} fill="#526784" fontSize="10">
                      {v}
                    </text>
                  </g>
                ))}
              </svg>
            </div>
            <div>
              <b>Job status</b>
              <div className="ringrow">
                <svg viewBox="0 0 112 112">
                  {[50, 29.17, 20.83].map((x, i) => (
                    <circle
                      key={x}
                      cx="56"
                      cy="56"
                      r="45"
                      strokeWidth="16"
                      pathLength="100"
                      strokeDasharray={`${x - 0.8} 100`}
                      strokeDashoffset={-[0, 50, 79.17][i]}
                      stroke={colours[i]}
                      fill="none"
                      transform="rotate(-90 56 56)"
                    />
                  ))}
                  <text
                    x="56"
                    y="58"
                    fontSize="24"
                    fontWeight="700"
                    fill="#14213b"
                    textAnchor="middle"
                  >
                    24
                  </text>
                  <text
                    x="56"
                    y="72"
                    fontSize="10"
                    fill="#526784"
                    textAnchor="middle"
                  >
                    Jobs
                  </text>
                </svg>
                <div>
                  {["In progress", "Scheduled", "On hold"].map((v, i) => (
                    <div key={v}>
                      <i style={{ background: colours[i] }} />
                      {v}
                      <b>{[12, 7, 5][i]}</b>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
          <div className="recent">
            <b>Recent jobs</b>
            {[
              ["Job no.", "Customer", "Work type", "Status", "Value"],
              ...jobs,
            ].map((row) => (
              <div key={row[0]}>
                {row.map((v, j) => (
                  <span key={j}>
                    <em data-state={v}>{v}</em>
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </figure>
  );
}
