import { forumPosts } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import Image from 'next/image';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { format, parseISO } from 'date-fns';

export default function ForumPage() {
  return (
    <div className="max-w-4xl mx-auto">
        <Card>
            <CardHeader>
                <CardTitle className="font-headline text-2xl">Community Forum</CardTitle>
                <CardDescription>Ask questions and share tips with fellow plant lovers.</CardDescription>
            </CardHeader>
            <CardContent>
                <Accordion type="single" collapsible className="w-full">
                {forumPosts.map((post) => {
                    const postImage = PlaceHolderImages.find(p => p.id === post.plantImageId);
                    return (
                    <AccordionItem value={post.id} key={post.id}>
                        <AccordionTrigger className="text-left hover:no-underline">
                        <div className="flex items-center w-full gap-4">
                            <Avatar>
                                <AvatarImage src={PlaceHolderImages.find(p => p.id === post.authorAvatarId)?.imageUrl} data-ai-hint="person face" />
                                <AvatarFallback>{post.author.charAt(0)}</AvatarFallback>
                            </Avatar>
                            <div className="flex-1">
                                <h3 className="font-semibold">{post.title}</h3>
                                <p className="text-sm text-muted-foreground">
                                by {post.author} on {format(parseISO(post.date), 'MMM d, yyyy')}
                                </p>
                            </div>
                            <div className="text-sm text-muted-foreground">
                                {post.replies.length} replies
                            </div>
                        </div>
                        </AccordionTrigger>
                        <AccordionContent className="pt-4 pb-2 pl-16 space-y-6">
                        <p className="text-foreground/90">{post.content}</p>
                        {postImage && (
                            <Image src={postImage.imageUrl} alt="User-submitted plant" width={300} height={300} className="rounded-lg object-cover" data-ai-hint={postImage.imageHint} />
                        )}

                        <div className="space-y-4">
                            {post.replies.map(reply => (
                            <div key={reply.id} className="flex gap-4">
                                <Avatar className="mt-1">
                                    <AvatarImage src={PlaceHolderImages.find(p => p.id === reply.authorAvatarId)?.imageUrl} data-ai-hint="person face" />
                                    <AvatarFallback>{reply.author.charAt(0)}</AvatarFallback>
                                </Avatar>
                                <div className="p-3 rounded-lg bg-background w-full">
                                    <div className="flex items-baseline justify-between">
                                        <p className="font-semibold">{reply.author}</p>
                                        <p className="text-xs text-muted-foreground">{format(parseISO(reply.date), 'MMM d, yyyy')}</p>
                                    </div>
                                    <p className="mt-1 text-foreground/90">{reply.content}</p>
                                </div>
                            </div>
                            ))}
                        </div>
                        </AccordionContent>
                    </AccordionItem>
                    );
                })}
                </Accordion>
            </CardContent>
        </Card>
    </div>
  );
}
