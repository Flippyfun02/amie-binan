import {
    TextInput,
    Textarea,
    SimpleGrid,
    Button,
    Stack,
    Title,
    Text,
    Card,
    Image,
} from "@mantine/core"
import {isNotEmpty, useForm} from '@mantine/form';
import emailjs from '@emailjs/browser';
import {useState} from "react";

export function EmailForm() {
    const [sent, setSent] = useState(false);
    const form = useForm({
        initialValues: {
            firstName: '',
            lastName: '',
            email: '',
            subject: '',
            message: '',
        },

        validate: {
            firstName: isNotEmpty(),
            lastName: isNotEmpty(),
            email: (value) => (/^\S+@\S+$/.test(value) ? null : 'Invalid email'),
            subject: isNotEmpty(),
            message: isNotEmpty(),
        },
    });

    async function handleSubmit(values: typeof form.values) {
        await emailjs.send(
            "service_4du7hpv",
            "template_ok12tnp",
            {
                title: values.subject,
                name: `${values.firstName} ${values.lastName}`,
                message: values.message,
                email: values.email,
            },
            "J1Fj2aTIrV83EG8bh"
        )
        console.log(values);
        setSent(true);
    }

    return (
        <>
            { sent ? (
                <Card withBorder p="md">
                    <Stack gap="sm" align="center">
                        <Image
                            src="roar.jpg"
                            radius="md"
                            style={{
                                filter: 'grayscale(100%) contrast(1.3) brightness(1.2)',
                                opacity: '0.25'
                            }}
                            w={{ base: "30vw", lg: "30vw" }}
                        />
                        <Title order={3}>Thank You!</Title>
                        <Text ta="center">Thanks for reaching out. I'll get back to you ASAP!</Text>
                    </Stack>

                </Card>

            ) : (
                <form onSubmit={form.onSubmit(handleSubmit)}>
                    <Stack gap="sm">
                        <SimpleGrid cols={{ base: 1, sm: 2 }} spacing="lg">
                            <TextInput
                                withAsterisk
                                label="First Name"
                                placeholder="First Name"
                                key={form.key('firstName')}
                                {...form.getInputProps('firstName')}
                            />
                            <TextInput
                                withAsterisk
                                label="Last Name"
                                placeholder="Last Name"
                                key={form.key('lastName')}
                                {...form.getInputProps('lastName')}
                            />
                        </SimpleGrid>
                        <TextInput
                            withAsterisk
                            label="Email"
                            placeholder="your@email.com"
                            key={form.key('email')}
                            {...form.getInputProps('email')}
                        />
                        <TextInput
                            withAsterisk
                            label="Subject"
                            placeholder="Subject"
                            key={form.key('subject')}
                            {...form.getInputProps('subject')}
                        />
                        <Textarea
                            label="Message"
                            placeholder="Your message..."
                            autosize
                            minRows={4}
                            maxRows={8}
                            withAsterisk
                            key={form.key('message')}
                            {...form.getInputProps('message')}
                        />
                        <Button type="submit" mt="md">
                            Send
                        </Button>
                    </Stack>

                </form>
            )}
        </>

    )
}