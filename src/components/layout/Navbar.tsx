"use client"
import { Heart, Menu, ShoppingCart, User } from "lucide-react";


import {
    Accordion,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import {
    NavigationMenu,
    NavigationMenuItem,
    NavigationMenuLink,
    NavigationMenuList,
} from "@/components/ui/navigation-menu";
import {
    Sheet,
    SheetContent,
    SheetHeader,
    SheetTitle,
    SheetTrigger,
} from "@/components/ui/sheet";
import Link from "next/link";
import { Navbar1Props } from "@/interfaces/navbar.interface";
import { usePathname } from "next/navigation";
import { signOut, useSession } from "next-auth/react";
import { Badge } from "../ui/badge";
import { useCart } from "@/context/CartContext";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { useWishlist } from "@/context/WishlistContext";
import { ModeToggle } from "../ModeToggle";

const Navbar = ({
    logo = {
        alt: "logo",
        title: "Exclusive",
    },
    menu = [
        { title: "Home", url: "/" },
        {
            title: "Products",
            url: "/products",
        },
        {
            title: "Categories",
            url: "/categories",
        },
        {
            title: "Brands",
            url: "/brands",
        },
        {
            title: "About",
            url: "/about",
        },
        {
            title: "Contact",
            url: "/contact",
        },
    ],
    auth = {
        login: { title: "Sign In", url: "/login" },
        signup: { title: "Sign Up", url: "/register" },
    },
}: Navbar1Props) => {
    const pathName = usePathname()
    const { status } = useSession()
    const { cartDetails } = useCart()
    const { wishlistDetails } = useWishlist()


    return (
        <section className="py-4 border-b-1 border-gray=200">
            <div className="container mx-auto">
                <nav className="hidden justify-between lg:flex">
                    <Link href="/" className="flex items-center gap-2">
                        <span className="text-lg font-semibold tracking-tighter">
                            {logo.title}
                        </span>
                    </Link>
                    <div className="flex items-center">
                        <NavigationMenu>
                            <NavigationMenuList>
                                {menu.map((item) => <NavigationMenuItem key={item.title}>
                                    <NavigationMenuLink
                                        href={item.url}
                                        className={`${pathName === item.url ? "underline" : ""} bg-background hover:bg-muted hover:text-accent-foreground group inline-flex h-10 w-max items-center justify-center rounded-md px-4 py-2 text-sm font-medium transition-colors`}
                                    >
                                        {item.title}
                                    </NavigationMenuLink>
                                </NavigationMenuItem>)}
                            </NavigationMenuList>
                        </NavigationMenu>
                    </div>
                    <div className="flex gap-2">
                        {status === "loading" ? (<span>Loading...</span>) : status === "unauthenticated" ?
                            (<>
                                <ModeToggle />
                                <Button asChild variant="outline" size="sm">
                                    <Link href={auth.login.url}>{auth.login.title}</Link>
                                </Button>
                                <Button asChild className="bg-teal-500" size="sm">
                                    <Link href={auth.signup.url}>{auth.signup.title}</Link>
                                </Button>
                            </>) :
                            (<>
                                <div className="flex items-center gap-4">
                                    <ModeToggle />
                                    <Link href="/wishlist" className="relative" >
                                        {wishlistDetails && wishlistDetails.count > 0 && <Badge
                                            className="absolute -top-2 -end-2 h-5 min-w-5 rounded-full px-1 font-mono tabular-nums"
                                            variant="destructive"
                                        >
                                            {wishlistDetails?.count}
                                        </Badge>}
                                        <Heart className="size-8" />
                                    </Link>

                                    <Link href="/cart" className="relative">
                                        {cartDetails && cartDetails?.numOfCartItems > 0 && <Badge
                                            className="absolute -top-2 -end-2 h-4 min-w-4 rounded-full px-1 font-mono tabular-nums"
                                            variant="destructive"
                                        >
                                            {cartDetails?.numOfCartItems}
                                        </Badge>}
                                        <ShoppingCart className="size-8" />
                                    </Link>

                                    <DropdownMenu>
                                        <DropdownMenuTrigger>
                                            <User className="size-8 cursor-pointer" />
                                        </DropdownMenuTrigger>
                                        <DropdownMenuContent>
                                            <DropdownMenuLabel><Link href={"/account"}>My Account</Link></DropdownMenuLabel>
                                            <DropdownMenuSeparator />
                                            <DropdownMenuItem><Link href={"/allorders"}>My Orders</Link></DropdownMenuItem>
                                            <DropdownMenuItem className="cursor-pointer" onClick={() => {
                                                signOut({ callbackUrl: "/login" })
                                            }}>Sign Out</DropdownMenuItem>
                                        </DropdownMenuContent>
                                    </DropdownMenu>
                                </div>
                            </>)
                        }
                    </div>
                </nav>

                <div className="block lg:hidden">
                    <div className="flex items-center justify-between">
                        <Link href="/" className="flex items-center gap-2 text-lg font-semibold tracking-tighter">
                            Exclusive
                        </Link>
                        <div className="flex gap-2">
                            <ModeToggle />
                            <div className="flex items-center gap-4">
                                {status === "loading" ? (<span>Loading...</span>) : status === "authenticated" &&
                                    <div className="flex items-center gap-4">
                                        <Link href="/wishlist" className="relative" >
                                            {wishlistDetails && wishlistDetails.count > 0 && <Badge
                                                className="absolute -top-2 -end-2 h-5 min-w-5 rounded-full px-1 font-mono tabular-nums"
                                                variant="destructive"
                                            >
                                                {wishlistDetails?.count}
                                            </Badge>}
                                            <Heart className="size-6" />
                                        </Link>

                                        <Link href="/cart" className="relative">
                                            {cartDetails && cartDetails?.numOfCartItems > 0 && <Badge
                                                className="absolute -top-2 -end-2 h-4 min-w-4 rounded-full px-1 font-mono tabular-nums"
                                                variant="destructive"
                                            >
                                                {cartDetails?.numOfCartItems}
                                            </Badge>}

                                            <ShoppingCart className="size-6" />
                                        </Link>

                                        <DropdownMenu>
                                            <DropdownMenuTrigger>
                                                <User className="size-6 cursor-pointer" />
                                            </DropdownMenuTrigger>
                                            <DropdownMenuContent>
                                                <DropdownMenuLabel><Link href={"/account"}>My Account</Link></DropdownMenuLabel>
                                                <DropdownMenuSeparator />
                                                <DropdownMenuItem><Link href={"/allorders"}>My Orders</Link></DropdownMenuItem>
                                                <DropdownMenuItem className="cursor-pointer" onClick={() => {
                                                    signOut({ callbackUrl: "/login" })
                                                }}>Sign Out</DropdownMenuItem>
                                            </DropdownMenuContent>
                                        </DropdownMenu>
                                    </div>}
                                <Sheet>
                                    <SheetTrigger asChild>
                                        <Button variant="outline" size="icon">
                                            <Menu className="size-4" />
                                        </Button>
                                    </SheetTrigger>
                                    <SheetContent side="top" className="overflow-y-auto">
                                        <SheetHeader>
                                            <SheetTitle>
                                                <Link href="/" className="flex items-center gap-2">
                                                    Exclusive
                                                </Link>
                                            </SheetTitle>
                                        </SheetHeader>
                                        <div className="p-4 flex flex-col gap-6">
                                            <Accordion
                                                type="single"
                                                collapsible
                                                className="flex w-full flex-col gap-4"
                                            >
                                                {menu.map((item) => <Link key={item.title} href={item.url} className={`${pathName === item.url ? "underline" : ""} text-md font-semibold`}>
                                                    {item.title}
                                                </Link>)}
                                            </Accordion>
                                        </div>
                                        <div className="flex flex-col gap-6 p-4">
                                            <div className="flex flex-col gap-3">
                                                {status === "loading" ? (<span>Loading...</span>) : status === "unauthenticated" ?
                                                    (<>
                                                        <Button asChild variant="outline" size="sm">
                                                            <Link href={auth.login.url}>{auth.login.title}</Link>
                                                        </Button>
                                                        <Button asChild size="sm">
                                                            <Link href={auth.signup.url}>{auth.signup.title}</Link>
                                                        </Button>
                                                    </>) :
                                                    (<>
                                                        <Button onClick={() => {
                                                            signOut({ callbackUrl: "/login" })
                                                        }} variant="outline" size="sm">
                                                            Sign Out
                                                        </Button>
                                                    </>)
                                                }
                                            </div>
                                        </div>
                                    </SheetContent>
                                </Sheet>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Navbar;
