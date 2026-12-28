import { cn } from "cn";

type DashBoardShellProps = React.HTMLAttributes<HTMLDivElement>;

export default function DashBoardShell({children, className, ...props}: DashBoardShellProps) {
    return (
        <div className={cn("grid items-center", className)} {...props}>{children}</div>
    )
}