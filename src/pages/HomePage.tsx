import {
    Box,
    Stack,
    Title,
    Text,
    Badge,
    Button,
    Group,
    Divider,
    Paper,
    SimpleGrid,
    Card,
    Image,
} from "@mantine/core";
import {IconMail, IconBrandGithub, IconSchool, IconBriefcase} from "@tabler/icons-react";
import { experiences, projects, techStack, courses } from "../information/info.ts"
import { ExperienceCard } from "../components/ExperienceCard"
import { ProjectCard } from "../components/ProjectCard"
import { EmailForm } from "../components/EmailForm"

const Section = ({ children, bg, id }: {
    children?: React.ReactNode,
    bg?: string,
    id?: string,
}) => (
    <>
        <Divider />
        <Box id={id} py="5rem" px="4rem" bg={bg}>
            <Stack>
                {children}
            </Stack>
        </Box>
    </>
);

export function HomePage() {
    return (
        <>
            <Box style={{ position: 'relative', height: 'calc(100vh - var(--app-shell-header-height))', overflow: 'hidden' }}>

                <Box style={{
                    position: 'absolute',
                    inset: 0,
                    backgroundImage: 'url(lion.jpg)',
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                    filter: 'grayscale(100%) contrast(1.3) brightness(1.2)',
                    opacity: '0.35',
                    zIndex: 0,
                }} />

                <Stack
                    justify="center"
                    style={{
                        position: 'relative',
                        zIndex: 1,
                        height: '100%',
                        padding: '0 4rem',
                    }}
                    gap="md"
                >
                    <Badge variant="light" size="lg" color="red">
                        Computer Science B.S.</Badge>
                    <Title fw={600} fz={60}>
                        Hi, I'm <span style={{ color: 'var(--mantine-color-red-5)' }}>Amie Binan</span>
                    </Title>
                    <Text maw={850} fz={{ base: 18, sm: 20 }} mb="sm">
                        A passionate computer science student building innovative solutions and expanding my
                        skills in software engineering. Currently seeking internship opportunities to apply my
                        knowledge in real-world projects.
                    </Text>
                    <Group gap="xs">
                        <Button
                            size="lg"
                            component="a"
                            href="#connect"
                        >
                            <Group gap="xs">
                                <IconMail stroke={2} />
                                Get in Touch
                            </Group>

                        </Button>
                        <Button
                            size="lg"
                            variant="default"
                            component="a"
                            href="https://github.com/Flippyfun02"
                            target="_blank"
                        >
                            <Group gap="xs">
                                <IconBrandGithub stroke={2} />
                                GitHub
                            </Group>
                        </Button>
                    </Group>
                </Stack>
            </Box>
            <Section id="about">
                <Title>About <span style={{ color: 'var(--mantine-color-red-5)' }}>Me</span></Title>
                <Group>
                    <Badge size="md" variant="light">New York Metropolitan Area</Badge>
                    <Badge size="md" variant="light">amiebinan@gmail.com</Badge>
                </Group>
                <SimpleGrid
                    cols={{ base: 1, sm: 2 }}
                    spacing={{ base: 10, md: 'xl' }}
                    verticalSpacing={{ base: 'md', md: 'xl' }}
                >
                    <Stack>
                        <Text>
                            I'm currently pursuing a degree in Computer Science at Worcester Polytechnic Institute.
                            I have a minor in Data Science. My journey in programming began with curiosity and has
                            evolved into a genuine passion for creating meaningful software solutions.
                        </Text>
                        <Text>
                            I'm particularly interested in web development, software engineering, and problem-solving.
                            I'm always eager to learn new technologies and collaborate on exciting projects that challenge
                            me to grow.
                        </Text>
                    </Stack>
                    <Stack>
                        <Paper p="md" bg="gray.1">
                            <Group align="flex-start">
                                <IconSchool size={25} color="var(--mantine-color-red-5)" />
                                <Stack gap={2}>
                                    <Title order={4}>Education</Title>
                                    <Text size="sm" c="dimmed">Bachelor of Science in Computer Science</Text>
                                    <Text size="sm" c="dimmed">Worcester Polytechnic Institute • Expected 2028</Text>
                                </Stack>
                            </Group>
                        </Paper>
                        <Paper p="md" bg="gray.1">
                            <Group align="flex-start">
                                <IconBriefcase size={25} color="var(--mantine-color-red-5)" />
                                <Stack gap={2}>
                                    <Title order={4}>Currently</Title>
                                    <Text size="sm" c="dimmed">Building projects and expanding my skillset</Text>
                                    <Text size="sm" c="dimmed">Pursuing opportunities in software engineering</Text>
                                </Stack>
                            </Group>
                        </Paper>
                    </Stack>
                </SimpleGrid>
            </Section>
            <Section id="experience">
                <Title c="red">Experience</Title>
                {experiences.map((experience) => (
                    <ExperienceCard key={experience.title} e={experience} />
                ))}
            </Section>
            <Section id="projects">
                <Title>Featured <span style={{ color: 'var(--mantine-color-red-5)' }}>Projects</span></Title>
                <SimpleGrid
                    cols={{ base: 1, sm: 2 }}
                    spacing={{ base: 10, md: 'xl' }}
                    verticalSpacing={{ base: 'md', md: 'xl' }}
                >
                    {projects.map((project) => (
                        <ProjectCard key={project.title} project={project} />
                    ))}
                </SimpleGrid>
            </Section>
            <Section id="skills">
                <Title>Skills & <span style={{ color: 'var(--mantine-color-red-5)' }}>Technologies</span></Title>
                <SimpleGrid cols={{ base: 1, md: 3}} verticalSpacing={{ base: 'xl', md: 'md' }}>
                    <Stack>
                        <Title order={3} pl="sm" style={{ borderLeft: '4px solid var(--mantine-color-red-5)' }}>
                            Programming Languages
                        </Title>
                        <Group gap="sm">
                            {techStack.languages.map((item) => (
                                <Badge variant="secondary" size="lg" key={item}>{item}</Badge>
                            ))}
                        </Group>
                    </Stack>
                    <Stack>
                        <Title order={3} pl="sm" style={{ borderLeft: '4px solid var(--mantine-color-red-5)' }}>
                            Frameworks & Libraries
                        </Title>
                        <Group gap="sm">
                            {techStack.frameworks.map((item) => (
                                <Badge variant="secondary" size="lg" key={item}>{item}</Badge>
                            ))}
                        </Group>
                    </Stack>
                    <Stack>
                        <Title order={3} pl="sm" style={{ borderLeft: '4px solid var(--mantine-color-red-5)' }}>
                            Tools & Technologies
                        </Title>
                        <Group gap="sm">
                            {techStack.technologies.map((item) => (
                                <Badge variant="secondary" size="lg" key={item}>{item}</Badge>
                            ))}
                        </Group>
                    </Stack>
                </SimpleGrid>
            </Section>
            <Section id="courses">
                <Title>Relevant <span style={{ color: 'var(--mantine-color-red-5)' }}>Coursework</span></Title>
                <SimpleGrid cols={{ base: 1, sm: 3 }}>
                    {courses.map((course) => (
                        <Card withBorder key={course}>{course}</Card>
                    ))}
                </SimpleGrid>
            </Section>
            <Section id="connect" bg="gray.1">
                <Title>Let's <span style={{ color: 'var(--mantine-color-red-5)' }}>Connect</span></Title>
                <SimpleGrid spacing="xl" cols={{ base: 1, sm: 2 }} style={{ alignItems: 'stretch', gridAutoRows: '1fr' }}>
                    <Stack>
                        <Text>I'm always open to discussing new opportunities and projects!</Text>
                        <EmailForm />
                    </Stack>
                    <div style={{ background: 'white', position: 'relative' }}>
                        <Image
                            src="baby.jpg"
                            radius="md"
                            h="100%"
                            style={{
                                position: 'absolute',
                                inset: 0,
                                objectFit: 'cover',
                                filter: 'grayscale(100%) contrast(0.9) brightness(1.2)',
                                opacity: '0.9',
                            }}
                        />
                    </div>
                </SimpleGrid>

            </Section>
        </>
    )
}