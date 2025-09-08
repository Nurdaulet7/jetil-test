import { Button } from "@shared/ui/Button"
import { LinkButton } from "@shared/ui/Button"
import { IconButton } from "@shared/ui/Button"
import Icon from "@shared/assets/icons/star-yellow.svg?react"
import UserIcon from "@shared/assets/icons/userIcon.svg?react"
import { Input } from "@shared/ui/Input/ui/Input"
import { PasswordInput } from "@shared/ui/Input/ui/PasswordInput"
import { SearchInput } from "@shared/ui/Input/ui/SearchInput"
import { useState } from "react"
import { Toggle } from "@shared/ui/Toggle"
import { Textarea } from "@shared/ui/Textarea/ui/Textarea"
import { Checkbox } from "@shared/ui/Checkbox/ui/Checkbox"
import { Select, type SelectOption } from "@shared/ui/Select/index"

const options: SelectOption[] = [
  { label: "Backend Senior Developer of Google company", icon: <Icon />, value: "backend" },
  { label: "Frontend", value: "frontend" },
  { label: "Fullstack", icon: <UserIcon />, value: "fullstack" },
  { label: "Devops", icon: <Icon />, value: "devops" },
  { label: "Tester", value: "tester" },
]

export const UiKitPage = () => {
  const [search, setSearch] = useState("")
  const [isDarkMode, setDarkMode] = useState(false)
  const [isChecked, setCheckbox] = useState(false)
  const [role, setRole] = useState<string | number>("")
  console.log(role)

  return (
    <div style={{ padding: 24, display: "grid", gap: 24 }}>
      <h2>Buttons</h2>
      <hr />
      <h3>Button</h3>
      <div style={{ display: "flex", gap: 12, alignItems: "end" }}>
        <Button visualStyle="primary" size="sm">
          Primary sm
        </Button>
        <Button visualStyle="primary" size="md">
          Primary md
        </Button>
        <Button visualStyle="primary" size="lg">
          Primary lg
        </Button>

        <Button visualStyle="primary" disabled size="md">
          Disabled
        </Button>
        <Button visualStyle="primary" loading size="md">
          Loading
        </Button>

        <Button visualStyle="primary" size="md">
          Primary with icon
          <Icon />
        </Button>
        <Button fullWidth visualStyle="primary" size="md">
          Primary full width
        </Button>
      </div>
      <div style={{ display: "flex", gap: 12, alignItems: "end" }}>
        <Button visualStyle="secondary" size="sm">
          Secondary sm
        </Button>
        <Button visualStyle="secondary" size="md">
          Secondary md
        </Button>
        <Button visualStyle="secondary" size="lg">
          Secondary lg
        </Button>

        <Button visualStyle="secondary" disabled size="md">
          Disabled
        </Button>
        <Button visualStyle="secondary" loading size="md">
          Secondary md
        </Button>

        <Button visualStyle="secondary">
          Secondary with icon
          <Icon />
        </Button>

        <Button fullWidth visualStyle="secondary" size="md">
          Secondary full width
        </Button>
      </div>

      <div style={{ display: "flex", gap: 12, alignItems: "end" }}>
        <Button visualStyle="outline" size="sm">
          Outline sm
        </Button>
        <Button visualStyle="outline">Outline md</Button>
        <Button visualStyle="outline" size="lg">
          Outline lg
        </Button>

        <Button visualStyle="outline" disabled>
          Disabled
        </Button>
        <Button visualStyle="outline" loading>
          Loading
        </Button>

        <Button visualStyle="outline">
          Outline with icon
          <Icon />
        </Button>

        <Button fullWidth visualStyle="outline">
          Outline full width
        </Button>
      </div>

      <div style={{ display: "flex", gap: 12, alignItems: "end" }}>
        <Button visualStyle="ghost" size="sm">
          Ghost sm
        </Button>
        <Button visualStyle="ghost">Ghost md</Button>
        <Button visualStyle="ghost" size="lg">
          Ghost lg
        </Button>

        <Button visualStyle="ghost" disabled>
          Disabled
        </Button>
        <Button visualStyle="ghost" loading>
          Loading
        </Button>

        <Button visualStyle="ghost">
          Ghost with icon
          <Icon />
        </Button>

        <Button fullWidth visualStyle="ghost">
          Ghost full width
        </Button>
      </div>

      <hr />

      <h3>LinkButton</h3>
      <div style={{ display: "flex", gap: 12, alignItems: "baseline" }}>
        <LinkButton href="/profile" visualStyle="primary">
          Go to Profile
        </LinkButton>
        <LinkButton href="/profile" visualStyle="secondary">
          Go to Profile
        </LinkButton>
        <LinkButton href="/profile" visualStyle="outline">
          Go to Profile
        </LinkButton>
        <LinkButton href="https://school.jetil.kz/become-an-instructor" visualStyle="ghost">
          Go to Profile
        </LinkButton>
      </div>

      <div style={{ display: "flex", gap: 12, alignItems: "baseline" }}>
        <LinkButton loading href="/profile" visualStyle="primary">
          Go to Profile
        </LinkButton>
        <LinkButton loading href="/profile" visualStyle="secondary">
          Go to Profile
        </LinkButton>
        <LinkButton loading href="/profile" visualStyle="outline">
          Go to Profile
        </LinkButton>
        <LinkButton loading href="https://school.jetil.kz/become-an-instructor" visualStyle="ghost">
          Go to Profile
        </LinkButton>
      </div>

      <hr />

      <h3>IconButton</h3>
      <div style={{ display: "flex", gap: 12, alignItems: "baseline" }}>
        <IconButton
          icon={<Icon />}
          aria-label="Add to favorite"
          title="Add to favorite"
          visualStyle="primary"
        />
        <IconButton
          icon={<Icon />}
          aria-label="Add to favorite"
          title="Add to favorite"
          visualStyle="secondary"
        />
        <IconButton
          icon={<Icon />}
          aria-label="Add to favorite"
          title="Add to favorite"
          visualStyle="outline"
        />
        <IconButton
          icon={<Icon />}
          aria-label="Add to favorite"
          title="Add to favorite"
          visualStyle="ghost"
        />

        <IconButton
          icon={<Icon />}
          aria-label="Add to favorite"
          title="Add to favorite"
          visualStyle="primary"
          disabled
        />
      </div>

      <hr />

      <h2>Inputs</h2>
      <hr />
      <div style={{ display: "flex", flexDirection: "column", gap: 40, alignItems: "start" }}>
        <h3>Outlined</h3>
        <div style={{ display: "flex", gap: 30, alignItems: "end" }}>
          <Input inputStyle="outlined" size="sm" placeholder="Outlined input sm" />
          <Input inputStyle="outlined" size="md" placeholder="Outlined input md" />
          <Input inputStyle="outlined" size="lg" placeholder="Outlined input lg" />
          <Input
            inputStyle="outlined"
            size="md"
            placeholder="Outlined input md with icon"
            iconLeft={<UserIcon />}
          />
          <Input
            inputStyle="outlined"
            size="md"
            placeholder="Outlined input md with icon"
            iconRight={<UserIcon />}
          />
        </div>
        <div style={{ display: "flex", gap: 30, alignItems: "end" }}>
          <Input
            inputStyle="outlined"
            label="Outlined input sm"
            size="sm"
            placeholder="Outlined input sm with label"
          />
          <Input
            inputStyle="outlined"
            label="Outlined input md"
            size="md"
            placeholder="Outlined input md with label"
          />
          <Input
            inputStyle="outlined"
            label="Outlined input lg"
            size="lg"
            placeholder="Outlined input lg with label"
          />
          <Input
            inputStyle="outlined"
            label="Outlined input with icon"
            size="md"
            placeholder="Outlined input md with icon"
            iconLeft={<UserIcon />}
          />
          <Input
            inputStyle="outlined"
            label="Outlined input with icon"
            size="md"
            placeholder="Outlined input md with icon"
            iconRight={<UserIcon />}
          />
        </div>
        <div style={{ display: "flex", gap: 30, alignItems: "end" }}>
          <Input
            inputStyle="outlined"
            required
            showAsterisk
            label="Outlined input required sm"
            size="sm"
            placeholder="Outlined input required sm"
          />
          <Input
            inputStyle="outlined"
            required
            showAsterisk
            label="Outlined input required md"
            size="md"
            placeholder="Outlined input required md"
          />
          <Input
            inputStyle="outlined"
            required
            showAsterisk
            label="Outlined input required lg"
            size="lg"
            placeholder="Outlined input required lg"
          />
          <Input
            inputStyle="outlined"
            required
            showAsterisk
            label="Outlined input required md"
            size="md"
            placeholder="Outlined input md with icon"
            iconLeft={<UserIcon />}
          />
          <Input
            inputStyle="outlined"
            required
            showAsterisk
            label="Outlined input required md"
            size="md"
            placeholder="Outlined input md with icon"
            iconRight={<UserIcon />}
          />
        </div>
        <div style={{ display: "flex", gap: 30, alignItems: "end" }}>
          <Input
            inputStyle="outlined"
            required
            showAsterisk
            label="Outlined input required sm"
            size="sm"
            placeholder="Outlined input required sm"
            error="Error message"
          />
          <Input
            inputStyle="outlined"
            required
            showAsterisk
            label="Outlined input required md"
            size="md"
            placeholder="Outlined input required md"
            error="Error message"
          />
          <Input
            inputStyle="outlined"
            required
            showAsterisk
            label="Outlined input required lg"
            size="lg"
            placeholder="Outlined input required lg"
            error="Error message"
          />
        </div>
      </div>
      <hr />
      <div style={{ display: "flex", flexDirection: "column", gap: 40, alignItems: "start" }}>
        <h3>Filled</h3>
        <div style={{ display: "flex", gap: 30, alignItems: "end" }}>
          <Input inputStyle="filled" size="sm" placeholder="Filled input sm" />
          <Input inputStyle="filled" size="md" placeholder="Filled input md" />
          <Input inputStyle="filled" size="lg" placeholder="Filled input lg" />
          <Input
            inputStyle="filled"
            size="md"
            placeholder="Filled input md with icon"
            iconLeft={<UserIcon />}
          />
          <Input
            inputStyle="filled"
            size="md"
            placeholder="Filled input md with icon"
            iconRight={<UserIcon />}
          />
        </div>
        <div style={{ display: "flex", gap: 30, alignItems: "end" }}>
          <Input
            inputStyle="filled"
            label="Filled input sm"
            size="sm"
            placeholder="Filled input sm with label"
          />
          <Input
            inputStyle="filled"
            label="Filled input md"
            size="md"
            placeholder="Filled input md with label"
          />
          <Input
            inputStyle="filled"
            label="Filled input lg"
            size="lg"
            placeholder="Filled input lg with label"
          />
          <Input
            inputStyle="filled"
            label="Filled input with icon"
            size="md"
            placeholder="Filled input md with icon"
            iconLeft={<UserIcon />}
          />
          <Input
            inputStyle="filled"
            label="Filled input with icon"
            size="md"
            placeholder="Filled input md with icon"
            iconRight={<UserIcon />}
          />
        </div>
        <div style={{ display: "flex", gap: 30, alignItems: "end" }}>
          <Input
            inputStyle="filled"
            required
            showAsterisk
            label="Filled input required sm"
            size="sm"
            placeholder="Filled input required sm"
          />
          <Input
            inputStyle="filled"
            required
            showAsterisk
            label="Filled input required md"
            size="md"
            placeholder="Filled input required md"
          />
          <Input
            inputStyle="filled"
            required
            showAsterisk
            label="Filled input required lg"
            size="lg"
            placeholder="Filled input required lg"
          />
          <Input
            inputStyle="filled"
            required
            showAsterisk
            label="Filled input required md"
            size="md"
            placeholder="Filled input md with icon"
            iconLeft={<UserIcon />}
          />
          <Input
            inputStyle="filled"
            required
            showAsterisk
            label="Filled input required md"
            size="md"
            placeholder="Filled input md with icon"
            iconRight={<UserIcon />}
          />
        </div>
        <div style={{ display: "flex", gap: 30, alignItems: "end" }}>
          <Input
            inputStyle="filled"
            required
            showAsterisk
            label="Filled input required sm"
            size="sm"
            placeholder="Filled input required sm"
            error="Error message"
          />
          <Input
            inputStyle="filled"
            required
            showAsterisk
            label="Filled input required md"
            size="md"
            placeholder="Filled input required md"
            error="Error message"
          />
          <Input
            inputStyle="filled"
            required
            showAsterisk
            label="Filled input required lg"
            size="lg"
            placeholder="Filled input required lg"
            error="Error message"
          />
        </div>
      </div>

      <hr />
      <div style={{ display: "flex", flexDirection: "column", gap: 40, alignItems: "start" }}>
        <h3>Underlined</h3>
        <div style={{ display: "flex", gap: 30, alignItems: "end" }}>
          <Input inputStyle="underlined" size="sm" placeholder="Underlined input sm" />
          <Input inputStyle="underlined" size="md" placeholder="Underlined input md" />
          <Input inputStyle="underlined" size="lg" placeholder="Underlined input lg" />
          <Input
            inputStyle="underlined"
            size="md"
            placeholder="Underlined input md with icon"
            iconLeft={<UserIcon />}
          />
          <Input
            inputStyle="underlined"
            size="md"
            placeholder="Underlined input md with icon"
            iconRight={<UserIcon />}
          />
        </div>
        <div style={{ display: "flex", gap: 30, alignItems: "end" }}>
          <Input
            inputStyle="underlined"
            label="Underlined input sm"
            size="sm"
            placeholder="Underlined input sm with label"
          />
          <Input
            inputStyle="underlined"
            label="Underlined input md"
            size="md"
            placeholder="Underlined input md with label"
          />
          <Input
            inputStyle="underlined"
            label="Underlined input lg"
            size="lg"
            placeholder="Underlined input lg with label"
          />
          <Input
            inputStyle="underlined"
            label="Underlined input with icon"
            size="md"
            placeholder="Underlined input md with icon"
            iconLeft={<UserIcon />}
          />
          <Input
            inputStyle="underlined"
            label="Underlined input with icon"
            size="md"
            placeholder="Underlined input md with icon"
            iconRight={<UserIcon />}
          />
        </div>
        <div style={{ display: "flex", gap: 30, alignItems: "end" }}>
          <Input
            inputStyle="underlined"
            required
            showAsterisk
            label="Underlined input required sm"
            size="sm"
            placeholder="Underlined input required sm"
          />
          <Input
            inputStyle="underlined"
            required
            showAsterisk
            label="Underlined input required md"
            size="md"
            placeholder="Underlined input required md"
          />
          <Input
            inputStyle="underlined"
            required
            showAsterisk
            label="Underlined input required lg"
            size="lg"
            placeholder="Underlined input required lg"
          />
          <Input
            inputStyle="underlined"
            required
            showAsterisk
            label="Underlined input required md"
            size="md"
            placeholder="Underlined input md with icon"
            iconLeft={<UserIcon />}
          />
          <Input
            inputStyle="underlined"
            required
            showAsterisk
            label="Underlined input required md"
            size="md"
            placeholder="Underlined input md with icon"
            iconRight={<UserIcon />}
          />
        </div>
        <div style={{ display: "flex", gap: 30, alignItems: "end" }}>
          <Input
            inputStyle="underlined"
            required
            showAsterisk
            label="Underlined input required sm"
            size="sm"
            placeholder="Underlined input required sm"
            error="Error message"
          />
          <Input
            inputStyle="underlined"
            required
            showAsterisk
            label="Underlined input required md"
            size="md"
            placeholder="Underlined input required md"
            error="Error message"
          />
          <Input
            inputStyle="underlined"
            required
            showAsterisk
            label="Underlined input required lg"
            size="lg"
            placeholder="Underlined input required lg"
            error="Error message"
          />
        </div>
      </div>
      <hr />
      <div style={{ display: "flex", flexDirection: "column", gap: 40, alignItems: "start" }}>
        <h3>Search Input</h3>
        <div style={{ display: "flex", gap: 30, alignItems: "end" }}>
          <SearchInput
            placeholder="Course name"
            size="sm"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            onSearch={(val) => console.log("Search:", val)}
            onClear={() => setSearch("")}
          />
          <SearchInput
            placeholder="Course name"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            onSearch={(val) => console.log("Search:", val)}
            onClear={() => setSearch("")}
          />
          <SearchInput
            placeholder="Course name"
            size="lg"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            onSearch={(val) => console.log("Search:", val)}
            onClear={() => setSearch("")}
          />
        </div>

        <div style={{ display: "flex", gap: 30, alignItems: "end" }}>
          <SearchInput
            placeholder="Course name"
            size="sm"
            inputStyle="filled"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            onSearch={(val) => console.log("Search:", val)}
            onClear={() => setSearch("")}
          />
          <SearchInput
            placeholder="Course name"
            value={search}
            inputStyle="filled"
            onChange={(e) => setSearch(e.target.value)}
            onSearch={(val) => console.log("Search:", val)}
            onClear={() => setSearch("")}
          />
          <SearchInput
            placeholder="Course name"
            size="lg"
            inputStyle="filled"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            onSearch={(val) => console.log("Search:", val)}
            onClear={() => setSearch("")}
          />
        </div>
        <div style={{ display: "flex", gap: 30, alignItems: "end" }}>
          <SearchInput
            placeholder="Course name"
            size="sm"
            inputStyle="underlined"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            onSearch={(val) => console.log("Search:", val)}
            onClear={() => setSearch("")}
          />
          <SearchInput
            placeholder="Course name"
            inputStyle="underlined"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            onSearch={(val) => console.log("Search:", val)}
            onClear={() => setSearch("")}
          />
          <SearchInput
            placeholder="Course name"
            size="lg"
            inputStyle="underlined"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            onSearch={(val) => console.log("Search:", val)}
            onClear={() => setSearch("")}
          />
        </div>
      </div>
      <hr />
      <div style={{ display: "flex", flexDirection: "column", gap: 40, alignItems: "start" }}>
        <h3>Password Input</h3>
        <div style={{ display: "flex", gap: 30, alignItems: "end" }}>
          <PasswordInput
            label="Пароль"
            placeholder="Введите пароль"
            required
            size="sm"
            inputStyle="outlined"
            error="Пароль слишком короткий"
          />

          <PasswordInput
            label="Пароль"
            placeholder="Введите пароль"
            required
            size="md"
            inputStyle="outlined"
            error="Пароль слишком короткий"
          />

          <PasswordInput
            label="Пароль"
            placeholder="Введите пароль"
            required
            size="lg"
            inputStyle="outlined"
            error="Пароль слишком короткий"
          />
        </div>
        <div style={{ display: "flex", gap: 30, alignItems: "end" }}>
          <PasswordInput
            label="Пароль"
            placeholder="Введите пароль"
            required
            size="sm"
            inputStyle="filled"
            error="Пароль слишком короткий"
          />

          <PasswordInput
            label="Пароль"
            placeholder="Введите пароль"
            required
            size="md"
            inputStyle="filled"
            error="Пароль слишком короткий"
          />

          <PasswordInput
            label="Пароль"
            placeholder="Введите пароль"
            required
            size="lg"
            inputStyle="filled"
            error="Пароль слишком короткий"
          />
        </div>
        <div style={{ display: "flex", gap: 30, alignItems: "end" }}>
          <PasswordInput
            label="Пароль"
            placeholder="Введите пароль"
            required
            size="sm"
            inputStyle="underlined"
            error="Пароль слишком короткий"
          />

          <PasswordInput
            label="Пароль"
            placeholder="Введите пароль"
            required
            size="md"
            inputStyle="underlined"
            error="Пароль слишком короткий"
          />

          <PasswordInput
            label="Пароль"
            placeholder="Введите пароль"
            required
            size="lg"
            inputStyle="underlined"
            error="Пароль слишком короткий"
          />
        </div>
        <h3>Toggle</h3>
        <div style={{ display: "flex", gap: 30, alignItems: "end" }}>
          <Toggle
            checked={isDarkMode}
            size="sm"
            onToggle={setDarkMode}
            aria-label="Dark mode toggle"
          />
          <Toggle checked={isDarkMode} onToggle={setDarkMode} aria-label="Dark mode toggle" />
          <Toggle
            checked={isDarkMode}
            size="lg"
            onToggle={setDarkMode}
            aria-label="Dark mode toggle"
          />
          <Toggle
            disabled
            checked={isDarkMode}
            onToggle={setDarkMode}
            aria-label="Dark mode toggle"
          />
        </div>
        <h3>Textarea</h3>
        <div style={{ display: "flex", gap: 30, alignItems: "start", width: "80%" }}>
          <Textarea
            label="Описание"
            placeholder="Введите описание..."
            required
            showAsterisk
            fullWidth
            size="sm"
            variant="outlined"
          />
          <Textarea
            fullWidth
            label="Описание"
            placeholder="Введите описание..."
            required
            showAsterisk
            size="md"
            variant="outlined"
          />
          <Textarea
            label="Описание"
            fullWidth
            placeholder="Введите описание..."
            required
            showAsterisk
            size="lg"
            variant="outlined"
          />
        </div>
        <div style={{ display: "flex", gap: 30, alignItems: "start", width: "80%" }}>
          <Textarea
            label="Описание"
            placeholder="Введите описание..."
            required
            showAsterisk
            fullWidth
            error="Заполните это поле"
            size="sm"
            variant="outlined"
          />
          <Textarea
            fullWidth
            label="Описание"
            placeholder="Введите описание..."
            required
            showAsterisk
            error="Заполните это поле"
            size="md"
            variant="outlined"
          />
          <Textarea
            label="Описание"
            fullWidth
            placeholder="Введите описание..."
            required
            showAsterisk
            error="Заполните это поле"
            size="lg"
            variant="outlined"
          />
        </div>
        <div style={{ display: "flex", gap: 30, alignItems: "start", width: "80%" }}>
          <Checkbox
            checked={isChecked}
            size="sm"
            onChange={setCheckbox}
            label="Я согласен с Условиями"
          />
          <Checkbox checked={isChecked} onChange={setCheckbox} label="Я согласен с Условиями" />
          <Checkbox
            size="lg"
            checked={isChecked}
            onChange={setCheckbox}
            label="Я согласен с Условиями"
          />
        </div>
        <h3>Select</h3>
        <div style={{ display: "flex", gap: 30, alignItems: "end", width: "80%" }}>
          <Select
            value={role}
            onChange={setRole}
            options={options}
            placeholder="Select role"
            required
            showAsterisk
            label="Your job:"
            size="sm"
            error="error error"
          />
          <Select
            value={role}
            onChange={setRole}
            options={options}
            placeholder="Select role"
            required
            label="Your job:"
            showAsterisk
            size="md"
            error="error error"
          />
          <Select
            value={role}
            onChange={setRole}
            options={options}
            placeholder="Select role"
            required
            label="Your job:"
            showAsterisk
            size="lg"
            error="error error"
          />
        </div>
        <div style={{ display: "flex", gap: 30, alignItems: "end", width: "80%" }}>
          <Select
            value={role}
            onChange={setRole}
            options={options}
            placeholder="Select role"
            required
            showAsterisk
            label="Your job:"
            size="sm"
          />
          <Select
            value={role}
            onChange={setRole}
            options={options}
            placeholder="Select role"
            required
            label="Your job:"
            showAsterisk
            size="md"
            readOnly
          />
          <Select
            value={role}
            onChange={setRole}
            options={options}
            placeholder="Select role"
            required
            label="Your job:"
            showAsterisk
            size="lg"
            loading
          />
          <Select
            value={role}
            onChange={setRole}
            options={options}
            placeholder="Select role"
            required
            label="Your job:"
            showAsterisk
            size="lg"
            disabled
          />
        </div>
        <div style={{ display: "flex", gap: 30, alignItems: "end", width: "80%" }}>
          <Select
            value={role}
            onChange={setRole}
            options={options}
            placeholder="Select role"
            size="sm"
          />
          <Select
            value={role}
            onChange={setRole}
            options={options}
            placeholder="Select role"
            size="md"
          />
          <Select
            value={role}
            onChange={setRole}
            options={options}
            placeholder="Select role"
            size="lg"
            loading
          />
          <Select
            value={role}
            onChange={setRole}
            options={options}
            placeholder="Select role"
            size="lg"
          />
        </div>
        <h3>Checkbox</h3>
        <div style={{ display: "flex", gap: 30, alignItems: "start", width: "100%" }}>
          <Checkbox
            checked={isChecked}
            error="Need to confirm"
            size="sm"
            onChange={setCheckbox}
            label="Я согласен с Условиями"
          />
          <Checkbox
            checked={isChecked}
            error="Need to confirm"
            onChange={setCheckbox}
            label="Я согласен с Условиями"
          />
          <Checkbox
            size="lg"
            checked={isChecked}
            error="Need to confirm"
            onChange={setCheckbox}
            label="Я согласен с Условиями"
          />
        </div>
      </div>
    </div>
  )
}
