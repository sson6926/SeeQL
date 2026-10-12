import {Box, Card, Tab, Tabs} from "@mui/material";
import {AssignmentOutlined, EmojiEventsOutlined, InfoOutlined} from "@mui/icons-material";
import {useContestDetail} from "./useContestDetail.js";
import {ContestHeader} from "./components/ContestHeader.jsx";
import {ContestProblemList} from "./components/ContestProblemList.jsx";
import {ContestLeaderboard} from "./components/ContestLeaderboard.jsx";
import {ContestRules} from "./components/ContestRules.jsx";

export const ContestDetailPage = () => {
    const {contest, problems, leaderboard, state, actions} = useContestDetail();
    const {activeTab, canViewProblems, formattedTime, progressPercent, searchParticipant} = state;
    const {setActiveTab, setSearchParticipant, handleProblemClick, handleBackToContests} = actions;

    const isUpcoming = contest.status === "UPCOMING";

    return (
        <Box sx={{pb: 6}}>
            <ContestHeader
                contest={contest}
                formattedTime={formattedTime}
                progressPercent={progressPercent}
                onBackClick={handleBackToContests}
            />

            <Card
                elevation={0}
                sx={{
                    mb: 3,
                    borderRadius: 1.5,
                    border: "1px solid",
                    borderColor: "divider",
                    backgroundColor: "background.paper"
                }}
            >
                <Tabs
                    value={activeTab}
                    onChange={(_e, val) => setActiveTab(val)}
                    variant="scrollable"
                    allowScrollButtonsMobile
                    sx={{
                        borderBottom: "1px solid",
                        borderColor: "divider",
                        px: 2,
                        "& .MuiTab-root": {
                            textTransform: "none",
                            fontWeight: 700,
                            minHeight: 48,
                            fontSize: "0.875rem"
                        }
                    }}
                >
                    {canViewProblems && (
                        <Tab
                            value="problems"
                            icon={<AssignmentOutlined sx={{fontSize: 18}} />}
                            iconPosition="start"
                            label={`Danh sách bài thi (${problems.length})`}
                        />
                    )}
                    <Tab
                        value="leaderboard"
                        icon={<EmojiEventsOutlined sx={{fontSize: 18}} />}
                        iconPosition="start"
                        label={isUpcoming ? `Thí sinh đăng ký (${leaderboard.length})` : `Bảng xếp hạng (${leaderboard.length})`}
                    />
                    <Tab
                        value="rules"
                        icon={<InfoOutlined sx={{fontSize: 18}} />}
                        iconPosition="start"
                        label="Thể lệ & Quy định"
                    />
                </Tabs>
            </Card>

            {activeTab === "problems" && canViewProblems && (
                <ContestProblemList
                    problems={problems}
                    onProblemClick={handleProblemClick}
                    isUpcoming={isUpcoming}
                />
            )}

            {activeTab === "leaderboard" && (
                <ContestLeaderboard
                    leaderboard={leaderboard}
                    searchTerm={searchParticipant}
                    onSearchChange={setSearchParticipant}
                />
            )}

            {activeTab === "rules" && <ContestRules contest={contest} />}
        </Box>
    );
};

export default ContestDetailPage;
