# Changelog

## 2026-12-15

- [635d1a9](https://github.com/craigahobbs/bare-script-c/commit/635d1a9) - Skip every make target with a notice on Windows, which has no cc and is not supported yet

- [60ba9c4](https://github.com/craigahobbs/bare-script-c/commit/60ba9c4) - Sync the include library from bare-script 5.2.0 - hash.bare, wsgi.bare, wsgiAPIDoc.bare, and barescriptLintUnboundGlobals - and add the systemFetch request "method" member, 2xx HTTP success, and stringEncode of surrogates as JavaScript encodes them

- [ac821b2](https://github.com/craigahobbs/bare-script-c/commit/ac821b2) - Sync the include library from bare-script 5.1.16 - baredoc's optional argument syntax and signatures, shorter library docs, and unittestDeepEqual failing on a failed JSON serialization

- [aef7119](https://github.com/craigahobbs/bare-script-c/commit/aef7119) - Re-measure the performance data at five runs for every language after bare-script-py's C runtime re-port and the include library sync

- [6893419](https://github.com/craigahobbs/bare-script-c/commit/6893419) - Sync the include library from bare-script 5.1.15 - tar.bare, the references' base64.bare and gzip.bare, and their parser, linter, and chart changes - and fetch binary data as byte value arrays

- [3d1a622](https://github.com/craigahobbs/bare-script-c/commit/3d1a622) - Re-measure the performance data at five runs after the string copy and regex word-skip changes

- [ae2bd8e](https://github.com/craigahobbs/bare-script-c/commit/ae2bd8e) - Step the regex search over the inside of words for a pattern that cannot begin a match there, as a syntax highlighter's cannot

- [5dfe02a](https://github.com/craigahobbs/bare-script-c/commit/5dfe02a) - Copy a short string's bytes as two overlapping word moves rather than a library call in concatenation, append, and the string constructors

- [6e215bb](https://github.com/craigahobbs/bare-script-c/commit/6e215bb) - Re-measure the performance data at five runs after the profile, simplification, and training changes

- [160e9d6](https://github.com/craigahobbs/bare-script-c/commit/160e9d6) - Train the release profile on the include generator too, a script running without coverage, so the statement marker's ordinary path is laid out as the likely one

- [6832d33](https://github.com/craigahobbs/bare-script-c/commit/6832d33) - Find a case group's members through BS_TABLE_FIND, merge the case mapping branches, drop the test-only bsNumberFormat, and tidy tests and header comments

- [7bb46fb](https://github.com/craigahobbs/bare-script-c/commit/7bb46fb) - Drop the relocation's data-word skips, the test-only bsExprToModel, and two unreachable coverage-excluded lines, and correct stale comments

- [a3214cd](https://github.com/craigahobbs/bare-script-c/commit/a3214cd) - Tidy value.c - bsValueIs by bits past numbers and datetimes, the intern regrow and time zone checks, misplaced comments - and state the JSON decoder's memo in one block comment

- [8a01d64](https://github.com/craigahobbs/bare-script-c/commit/8a01d64) - Presize a regex match's groups object to at most sixteen entries

- [73afb93](https://github.com/craigahobbs/bare-script-c/commit/73afb93) - Decide equality from the bits for values of different types and for nulls and booleans

- [eff6663](https://github.com/craigahobbs/bare-script-c/commit/eff6663) - Jump on an objectGet or objectHas call's result in one opcode when the result only decides the jump

- [57e5063](https://github.com/craigahobbs/bare-script-c/commit/57e5063) - Find a non-integer's shortest round-trip digits by exact scaled division, falling back to the libc search

- [7068fc3](https://github.com/craigahobbs/bare-script-c/commit/7068fc3) - Start an intrinsic call site's verified bits at the unset marker, which no global holds, rather than zero, the number zero's bits

- [3c4858c](https://github.com/craigahobbs/bare-script-c/commit/3c4858c) - Check a call site's cache with one compare of a key joining the options epoch and the globals generation

- [fd3ca9c](https://github.com/craigahobbs/bare-script-c/commit/fd3ca9c) - Widen the value payload to 48 bits so Linux ARM64 heap pointers fit

- [dd608df](https://github.com/craigahobbs/bare-script-c/commit/dd608df) - add superclean target for common project makefile interface

- [de9cf1f](https://github.com/craigahobbs/bare-script-c/commit/de9cf1f) - update perf

- [58a8cc1](https://github.com/craigahobbs/bare-script-c/commit/58a8cc1) - Sync the vendored dataLineChart from bare-script

- [2a7b028](https://github.com/craigahobbs/bare-script-c/commit/2a7b028) - Sync the vendored include library from bare-script and bare-script-py

- [18f9bb4](https://github.com/craigahobbs/bare-script-c/commit/18f9bb4) - Host the README at the gh-pages root and link Home from the perf app

- [3d02e06](https://github.com/craigahobbs/bare-script-c/commit/3d02e06) - Re-measure the performance data at five runs

- [070bb83](https://github.com/craigahobbs/bare-script-c/commit/070bb83) - Restate the README's Compatibility section as the language definition

- [bdb8d9a](https://github.com/craigahobbs/bare-script-c/commit/bdb8d9a) - Publish the BareScript \(C\) Performance app and the data behind it

- [41b0aea](https://github.com/craigahobbs/bare-script-c/commit/41b0aea) - Re-measure the README performance section

- [70eee3c](https://github.com/craigahobbs/bare-script-c/commit/70eee3c) - Say at the intern table's teardown why a surviving string also leaves its pool class

- [34ba764](https://github.com/craigahobbs/bare-script-c/commit/34ba764) - Spell the regex atom handlers and the intrinsic prologues as one macro each

- [972b4aa](https://github.com/craigahobbs/bare-script-c/commit/972b4aa) - Parse test scripts and expressions through shared helpers

- [31b92a3](https://github.com/craigahobbs/bare-script-c/commit/31b92a3) - Release and free a value array through one helper, and trim the emitter, library, and CLI

- [3e827be](https://github.com/craigahobbs/bare-script-c/commit/3e827be) - Verify an intrinsic call site's global once per value rather than once per call

- [9c482c7](https://github.com/craigahobbs/bare-script-c/commit/9c482c7) - Scan a dot repeat to the line's end with memchr rather than a compare per byte

- [c6c43ae](https://github.com/craigahobbs/bare-script-c/commit/c6c43ae) - Mark unset only the slots a read can find unset, zeroing the rest of a frame

- [162e895](https://github.com/craigahobbs/bare-script-c/commit/162e895) - Box values in one 64-bit word - a double as itself, a tag and 47-bit payload in the negative quiet NaNs - with datetimes on the heap

- [a034ebd](https://github.com/craigahobbs/bare-script-c/commit/a034ebd) - Size a decoded JSON object or array from the last one at its depth, an object's entries fitted exactly

- [529dc0d](https://github.com/craigahobbs/bare-script-c/commit/529dc0d) - Run an unanchored regex search as one run that moves on to the next viable start position itself, and an anchored one only where its first set admits the subject's first code point

- [0f10e41](https://github.com/craigahobbs/bare-script-c/commit/0f10e41) - Keep each chunk's coverage count slots in a table indexed by statement, resolved on first record

- [ad4eb4e](https://github.com/craigahobbs/bare-script-c/commit/ad4eb4e) - Count and record statements a basic block at a time, one marker per block instead of one per statement

- [a3efb5c](https://github.com/craigahobbs/bare-script-c/commit/a3efb5c) - Test a shared span for ASCII before counting its code points, as the copy path does

- [225551a](https://github.com/craigahobbs/bare-script-c/commit/225551a) - Share a split's pieces from thirty-two bytes, where a slice header costs no more than the copy

- [dd240a7](https://github.com/craigahobbs/bare-script-c/commit/dd240a7) - Route invalid-model and parse-contains assertions through the shared test helpers

- [daf7661](https://github.com/craigahobbs/bare-script-c/commit/daf7661) - Match CLI short and long flags through one helper

- [67f1bf2](https://github.com/craigahobbs/bare-script-c/commit/67f1bf2) - Decode a JSON quoted string through one helper

- [43ec3a3](https://github.com/craigahobbs/bare-script-c/commit/43ec3a3) - Write objects through append and set, dropping the one-call wrappers

- [a9210a4](https://github.com/craigahobbs/bare-script-c/commit/a9210a4) - Parse a group name through the word-run helper and pair each character-class flag with its complement

- [7f46c5a](https://github.com/craigahobbs/bare-script-c/commit/7f46c5a) - Scan decimal digits through one helper

- [3d6a786](https://github.com/craigahobbs/bare-script-c/commit/3d6a786) - Share the inflater's failure tail

- [80aac0a](https://github.com/craigahobbs/bare-script-c/commit/80aac0a) - Share the emitter's map lookup and script-end, collect a function's slots in the statement walk, and relocate comparison jumps with the other binary operators

- [4081a2a](https://github.com/craigahobbs/bare-script-c/commit/4081a2a) - Spell the jump-list capacity and the options memset the way their neighbors do, and drop the leftover model-keys heading

- [9fbc25e](https://github.com/craigahobbs/bare-script-c/commit/9fbc25e) - Read size-aware strings through the span instead of a NUL-terminated copy

- [4949711](https://github.com/craigahobbs/bare-script-c/commit/4949711) - Serve system includes from the bundled library alone - remove the system include registry and search path, the CLI's BARESCRIPT_INCLUDE_PATH, and the interpreter's uncounted-statement branch only a registered include could reach - compute the Makefile's excluded include set once, reject an unknown include name, and document INCLUDE and INCLUDE_EXCLUDE as for application builds, which tests and training are not

- [a1696ec](https://github.com/craigahobbs/bare-script-c/commit/a1696ec) - Move the CLI entry point into bare.c behind BARESCRIPT_NO_MAIN, which the test and coverage builds define to supply a main of their own, and delete main.c

- [adf5aa0](https://github.com/craigahobbs/bare-script-c/commit/adf5aa0) - Stop exporting the number helpers, the string concatenation, the URL scheme test, the library function lookups, the expression-to-model conversion, and the stub accessor table, and pass bsEvaluateExpression its locals as a value in place of the one-field BSScope

- [ea2c5de](https://github.com/craigahobbs/bare-script-c/commit/ea2c5de) - Stop exporting bsStringTake, which only value.c calls, and the bundled include registry tables, which the implementation and its statically linked tests read while hosts have the accessor functions

- [b6c8b51](https://github.com/craigahobbs/bare-script-c/commit/b6c8b51) - Keep the call-site cache struct in internal.h behind a forward typedef in parser.h, correct parser.h's sentence on when a model is kept, state the ownership rules bsArrayInsert and bsObjectSetString follow, fill a parser error in its declaration order, and name perfx-check in the Makefile usage line

- [1777fa9](https://github.com/craigahobbs/bare-script-c/commit/1777fa9) - Tidy model.c and library.c - section headers that name the phases \(the model keys, the syntax tree, code emission\), the retained-model functions together at the end, bsCoverLine beside its table's writer, bsScriptNew taking the lines, the function index bound through bsEmitLimit as BS_INDEX_MAX, the include statement named in its switch, the two-step child store explained once, the array helpers beside their functions, one integer-range test, and a function-body operand overflow test

- [c240ea5](https://github.com/craigahobbs/bare-script-c/commit/c240ea5) - Tidy runtime.c - the statement error's two formats as one expression, bsIsInteger before the ToInt32 its comment names, the modulo helper beside the other operator helpers, the dispatch pragmas at the top of the file as regex.c has them, the coverage keys beside the interpreter that reads them, and the intrinsic comment naming arrayPush's second shape

- [6887491](https://github.com/craigahobbs/bare-script-c/commit/6887491) - Order regex.c by phase - parse, the program, emit, the regex value, match - with the trail and backtrack pushes beside their kin and the program free folded into the regex free, compute a chain's first set through one function with an optional follow, record group naming and sharing while parsing instead of rescanning the names, and read the parse point through rxPeek

- [8840de4](https://github.com/craigahobbs/bare-script-c/commit/8840de4) - Order value.c by concept - the thread's value state with its pool macros after allocation, numbers after UTF-8 so the formatter needs no forward declarations, the intern table at the end of the strings, cleanup with reference counting - and let bsValueString's scalar cases share bsStringBytes, bsKeyCompare take two strings, one BS_COUNT_OF macro serve the five count-of spellings, and include.c keep its thread state in one struct

- [b12338a](https://github.com/craigahobbs/bare-script-c/commit/b12338a) - Group internal.h by the file that defines each declaration, fold the one-declaration includeSourceDecode.h into it, move the object entry memo to its only client, bsVersion to the runtime, and the per-file include lists to internal.h plus what it does not pull in, and intern string literals through one bsStringInternLiteral macro

- [2bddb69](https://github.com/craigahobbs/bare-script-c/commit/2bddb69) - Report the empty script's resident set in decimal MB, matching the perfx tables and the summary

- [f4851e8](https://github.com/craigahobbs/bare-script-c/commit/f4851e8) - Refresh the Performance section: the 438 KB library with a 127 KB compressed include table and 223 KB of code, and this runtime's re-measured perfx application times, memory, and include-library figures with their scores

- [45f89ab](https://github.com/craigahobbs/bare-script-c/commit/45f89ab) - Update the include-library size figures: 127 KB compressed with the shared strings, a 321 KB parser-and-linter release library and 438 KB with all thirty-two

- [d81f76f](https://github.com/craigahobbs/bare-script-c/commit/d81f76f) - Simplify the test harness - a longjmp that no longer guards a flag, an ASSERT_VALUE_STRING_KEEP for the retain-then-assert sites, a bsTestHTTPExpect helper for the serve-fetch-assert shape, a coverage rule printed from one place - and cover the two-function comparison

- [2cb800d](https://github.com/craigahobbs/bare-script-c/commit/2cb800d) - Mark an overflowed operand space through one bsEmitLimit helper, share the inline argument count as BS_ARGS_INLINE, move the unset marker to the runtime and the name helpers to the emitter that alone use them, drop the redundant Fn suffix from stringNew's function, and tidy the parser cleanup, the CLI's inline script name, and the model reader's initializer

- [f2c5f56](https://github.com/craigahobbs/bare-script-c/commit/f2c5f56) - Drop json's redundant offset copy and spell its two string-decode sites one way, and let the full case mapping select its own special-case table from the direction flag

- [c255cb0](https://github.com/craigahobbs/bare-script-c/commit/c255cb0) - Return the value constructors as compound literals, recycle strings, arrays, objects, and their buffers through one BS_POOL_GIVE macro, derive a pooled string's capacity and the object index size from state the value already carries, and compare two values by one type test and a switch

- [ba2fd7f](https://github.com/craigahobbs/bare-script-c/commit/ba2fd7f) - Size the inflater's code-length buffer for the largest header a dynamic block can name - 286 literal-length codes and 32 distance codes - so a stream with the maximum HDIST cannot write past it

- [5827441](https://github.com/craigahobbs/bare-script-c/commit/5827441) - Start a string builder in a per-thread scratch buffer so a small result finishes as a pooled string, with the growth and finish paths out of line

- [f0ded83](https://github.com/craigahobbs/bare-script-c/commit/f0ded83) - Bundle the strings the optional includes share once, in a table their version 2 models refer to through tagged references, inflated and interned on first use; reject a model whose statement count is missing

- [3a84cf2](https://github.com/craigahobbs/bare-script-c/commit/3a84cf2) - Deflate the bundled models with Huffman codes fitted to each model, written by the generator's own compressor on gzip.bare's matcher and decoded by a table-driven inflater that handles fixed and dynamic blocks

- [2c69ea5](https://github.com/craigahobbs/bare-script-c/commit/2c69ea5) - Format an integer in place and keep the number formatter's round-trip search out of line, so the string, join, and JSON encoder bodies stop inlining it; note the resident frames in DESIGN.md

- [ac16fdf](https://github.com/craigahobbs/bare-script-c/commit/ac16fdf) - Keep a resident frame for a script function called more than once, so a call fills only its slots instead of copying its constants and nulling its temporaries

- [fdb53d7](https://github.com/craigahobbs/bare-script-c/commit/fdb53d7) - Read a file into a buffer sized by fstat with one read, and let a string builder take a larger reservation as it is instead of doubling past it

- [58a607b](https://github.com/craigahobbs/bare-script-c/commit/58a607b) - Drop the expression scope's unused slots field

- [2ba3899](https://github.com/craigahobbs/bare-script-c/commit/2ba3899) - Route the test assertions through shared helpers, drop duplicated model and regex tests, set the CLI's URL-data free once, and bring the regex escape lists and the embedding example up to date

- [e38abb4](https://github.com/craigahobbs/bare-script-c/commit/e38abb4) - Return a value's string bytes as a struct, format the exponent with one snprintf, retain and release through the inline forms, and share the case-mapping tail

- [4d409d4](https://github.com/craigahobbs/bare-script-c/commit/4d409d4) - Fold the regex node-tree free into the compiler free, share the first-set union, emit the lookaround body start in place, and spell the interpreter's register reads and intrinsic misses one way

- [59a7ee9](https://github.com/craigahobbs/bare-script-c/commit/59a7ee9) - Fold the binary-operator lookup, pass the compare-jump node, count function arguments as slots, share the emitter's lazy maps, and drop redundant locals in the emitter and the model loaders

- [b347ce3](https://github.com/craigahobbs/bare-script-c/commit/b347ce3) - Re-measure README's performance figures after the JSON key memo and regex follow-set commits

- [dbcdc65](https://github.com/craigahobbs/bare-script-c/commit/dbcdc65) - Give a counted regex repeat the follow set of its continuation, so a lazy iteration whose position cannot begin it goes straight to the body without the doomed try and its backtrack entry

- [3e479c1](https://github.com/craigahobbs/bare-script-c/commit/3e479c1) - Decode a JSON record's keys through a memo of the last object's keys at each depth and position, appending a key the memo confirms without the duplicate scan while a record repeats a distinct record's keys in order

- [211eb80](https://github.com/craigahobbs/bare-script-c/commit/211eb80) - Re-measure README's performance figures after the shared-storage string slices

- [412c3a5](https://github.com/craigahobbs/bare-script-c/commit/412c3a5) - Share a long slice's bytes with its parent - stringSlice, match groups, split pieces, the parser's rest of the line - through a data pointer in a 32-byte string header whose capacity follows from the pool class or a word before unpooled bytes and whose hash shares a slot with the index, with size-aware readers taking a slice's span as it is

- [db4d8eb](https://github.com/craigahobbs/bare-script-c/commit/db4d8eb) - Note the measured-neutral objectNew call opcode and the inlining caveat in the profile loop's list

- [1efb697](https://github.com/craigahobbs/bare-script-c/commit/1efb697) - Share one call opcode among the one-argument math functions, chosen by the site's cached function, and note the measured-neutral constant-copy loop

- [a37f8a2](https://github.com/craigahobbs/bare-script-c/commit/a37f8a2) - Serve stringTrim, stringIndexOf, and arrayNewSize from the intrinsic switch through shared out-of-line bodies, and fill objectKeys' array directly

- [726c307](https://github.com/craigahobbs/bare-script-c/commit/726c307) - Compile stringCharCodeAt to a call opcode of its own

- [a4b5ac9](https://github.com/craigahobbs/bare-script-c/commit/a4b5ac9) - Add array buffer pool classes of two and four, round a small new array's capacity up to its class, and keep the pool paths out of the interpreter loop

- [c1865bd](https://github.com/craigahobbs/bare-script-c/commit/c1865bd) - Count statements through the options counter directly, an uncounted script's markers taking the slow path that gives the count back

- [a0e23d2](https://github.com/craigahobbs/bare-script-c/commit/a0e23d2) - Re-measure README's performance figures after the binary-model and simplification commits

- [981b6af](https://github.com/craigahobbs/bare-script-c/commit/981b6af) - Share the tests' JSON-model and script-execution helpers, keep the model tests that reach their own code, merge the regex coverage tests, name the long test key once, and bring five test comments and the generator up to date

- [62f075a](https://github.com/craigahobbs/bare-script-c/commit/62f075a) - Search the full case mappings through the table-find macro, scan a group name's run through one helper, and drop redundant initializations, casts, a duplicate mask constant, and forward declarations in the regex compiler, with two library functions reporting through the shared argument failure helper

- [f34248b](https://github.com/craigahobbs/bare-script-c/commit/f34248b) - Return an operand from the expression compiler, compile a consumed operand through one helper, read a model node's kind in place, keep the script-function closure data in runtime.c, and drop a one-caller jump helper, the reader's text temporaries, a second interning, and a forward declaration

- [8a74b1a](https://github.com/craigahobbs/bare-script-c/commit/8a74b1a) - Keep the emitter's syntax tree private to model.c, group the thread cleanups, initialize the number parsers' index in one step, name the JSON key flag, and bring five comments up to date with the binary models

- [f74d904](https://github.com/craigahobbs/bare-script-c/commit/f74d904) - Emit no statement markers for a system script instead of stripping them afterwards, and escape a regex string through a character table in one sized pass

- [3c05194](https://github.com/craigahobbs/bare-script-c/commit/3c05194) - Decode a system include's JSON model to objects for the object loader, dropping the JSON model reader the bundled models no longer need

- [235f355](https://github.com/craigahobbs/bare-script-c/commit/235f355) - Store the bundled include library as binary script models - a string table, then statements and expressions as tag bytes and varints - read straight into the emitter's syntax tree, with the accessors returning the inflated bytes and their size

- [ded6ae6](https://github.com/craigahobbs/bare-script-c/commit/ded6ae6) - Re-measure README's performance figures after the profile-guided loop

- [c440f29](https://github.com/craigahobbs/bare-script-c/commit/c440f29) - Compile a jump's condition as short-circuit jumps, so each comparison in an and/or chain is one comparison jump and a not flips the sense

- [c5ae3fa](https://github.com/craigahobbs/bare-script-c/commit/c5ae3fa) - Dispatch through a pointer to the instruction being run rather than an index, so the next instruction is one increment away

- [6507cf4](https://github.com/craigahobbs/bare-script-c/commit/6507cf4) - Index every alternation by first code point - a byte of alternative bits per ASCII code point for up to eight alternatives, a word for up to sixty-four - and drop the per-alternative first sets once indexed

- [d430e3c](https://github.com/craigahobbs/bare-script-c/commit/d430e3c) - Test a name's first character before comparing it with a word in the emitter and the model reader

- [0750eee](https://github.com/craigahobbs/bare-script-c/commit/0750eee) - Index alternations of up to sixty-four alternatives by first code point, with the table over ASCII and one mask for the code points past it, so a highlight keyword list tries only the keywords that begin with the letter at hand

- [6785f3c](https://github.com/craigahobbs/bare-script-c/commit/6785f3c) - Give objectHas a call opcode of its own, guarded by the site's warm cache and remembering the entry index like objectGet

- [52d5942](https://github.com/craigahobbs/bare-script-c/commit/52d5942) - Copy a chunk's constants into its registers after the temporaries so every operand is a plain register read, keep the names that call, load, store, and unknown-label sites refer to in a table of their own, and hand the interpreter its registers from the caller with a 192-register inline frame

- [d1fd289](https://github.com/craigahobbs/bare-script-c/commit/d1fd289) - Classify an arithmetic result as finite by subtracting it from itself, a subtract and a compare in place of the bit tests

- [4c34d60](https://github.com/craigahobbs/bare-script-c/commit/4c34d60) - Skip a statement of another shape through the skip helper, fold a statement's completeness into its return, and load a jump's or a return's optional expression through one helper

- [68cd319](https://github.com/craigahobbs/bare-script-c/commit/68cd319) - Read an expression into a node's field, an operator into its op, and a node with its members through one helper each, decode a member's value through one skip helper, and collect a function body's statements in one walk

- [d11d3eb](https://github.com/craigahobbs/bare-script-c/commit/d11d3eb) - Collect a function's argument names into the node's second list through the reader's context, and record that its statements were given in the context too

- [dfc73ef](https://github.com/craigahobbs/bare-script-c/commit/dfc73ef) - Document the syntax-tree emitter, the warm-cache intrinsic guard, the object call-site memo, the regex start scan, and the two-form Unicode tables, and re-measure README's performance figures

- [97a81e7](https://github.com/craigahobbs/bare-script-c/commit/97a81e7) - Keep the model reader's member and element callbacks out of line

- [78925a8](https://github.com/craigahobbs/bare-script-c/commit/78925a8) - Build a character class's ASCII membership from its ranges and predefined classes as bits, probing the code points one by one only for a folded class

- [ae2cbb3](https://github.com/craigahobbs/bare-script-c/commit/ae2cbb3) - Tell the model reader's keys apart by size and first character, with one byte compare to confirm

- [71031ec](https://github.com/craigahobbs/bare-script-c/commit/71031ec) - Keep the Unicode case tables' Basic Multilingual Plane entries in 16-bit form and only the entries past it in 32-bit form

- [6114360](https://github.com/craigahobbs/bare-script-c/commit/6114360) - Compile from a transient syntax tree loaded by a model-object loader or straight from model JSON - the bundled includes then build no model objects - with the emitter's validation moved into the loaders

- [1fb2ec9](https://github.com/craigahobbs/bare-script-c/commit/1fb2ec9) - Compute a character class's first set from its finished membership, so a predefined class no longer disables the search's start scan, and scan an ASCII subject with memchr for a one-byte set or a byte table otherwise

- [9bec3c1](https://github.com/craigahobbs/bare-script-c/commit/9bec3c1) - Decide equality of two numbers or two strings in the EQ, NE, JUMP_EQ, and JUMP_NE handlers - equal by pointer, unequal when both are interned, else by content

- [3484fe3](https://github.com/craigahobbs/bare-script-c/commit/3484fe3) - Trust an intrinsic call site's warm cache against the activation's globals object and send a cold or shadowed site to the general call, with the six small intrinsic bodies inline in the dispatch loop

- [abcf968](https://github.com/craigahobbs/bare-script-c/commit/abcf968) - Remember at each objectGet and objectSet call site the entry index its key was last found at, so a record built the same way is found at one compare

- [a5310af](https://github.com/craigahobbs/bare-script-c/commit/a5310af) - Share the emit accumulator for if/&&/||, look up typed object keys through the string-key pointer, and drop unused model includes

- [07d56ce](https://github.com/craigahobbs/bare-script-c/commit/07d56ce) - Use the coverage helper for hit counts, drop dead model work, and put tests with their neighbors

- [95e6643](https://github.com/craigahobbs/bare-script-c/commit/95e6643) - Skip the interned-key content scan until an object stores a non-interned key

- [edfda6c](https://github.com/craigahobbs/bare-script-c/commit/edfda6c) - Look up a typed objectGet through the string-key pointer

- [b500260](https://github.com/craigahobbs/bare-script-c/commit/b500260) - Skip the name load and global lookup on a warm intrinsic call site

- [fc15a49](https://github.com/craigahobbs/bare-script-c/commit/fc15a49) - Use the existing test helpers consistently and drop unreachable cleanup after a failing assertion

- [a71f073](https://github.com/craigahobbs/bare-script-c/commit/a71f073) - Forward bsAssign through the inline wrapper, drop a dead boolean store, and spell the inflate bit reader BSBits

- [caf24d8](https://github.com/craigahobbs/bare-script-c/commit/caf24d8) - Share register teardown, include-failure, array push-range, fetch-header walk, and chunk-end emit

- [afebfb9](https://github.com/craigahobbs/bare-script-c/commit/afebfb9) - Drop restated regex node zeros, write ANY in the same form as CHAR, free the compiler lists in one place, and delete a duplicated Unicode comment

- [cbd39e3](https://github.com/craigahobbs/bare-script-c/commit/cbd39e3) - Share one skip-and-take helper for JSON punctuation, one string-error cleanup, and one digit scan, and drop unused includes

- [4e09d1c](https://github.com/craigahobbs/bare-script-c/commit/4e09d1c) - Limit the simplification loop to reducing code, improving consistency, and improving clarity

- [d6890ed](https://github.com/craigahobbs/bare-script-c/commit/d6890ed) - Keep the allocation wrappers out of line so the runtime's allocations share one call site under macOS's call-site-bucketed allocator

- [de5d4e9](https://github.com/craigahobbs/bare-script-c/commit/de5d4e9) - Re-measure the README's performance tables after the Unicode and regex conformance work

- [d2fcf20](https://github.com/craigahobbs/bare-script-c/commit/d2fcf20) - Match JavaScript's regular expression semantics - a failed run unwinds its captures \(a stale capture crashed a backreference and corrupted a later match's groups\), the $& $` and $' replacement references, JavaScript's split rule, unmatched groups omitted from the match model, a repeated group's captures unset each iteration with an empty iteration past the minimum rejected, lookbehind bodies matched right to left, named backreferences resolved after the parse so one may precede its group and a shared name means the group that took part, and a repeated flag, a digit-led name, a name shared within one alternative, and a quantified lookaround rejected - keeping the legacy octal and escape forms rejected as they were

- [c4f68a4](https://github.com/craigahobbs/bare-script-c/commit/c4f68a4) - Define Unicode whitespace and case behavior as standard JavaScript's - the regex \\s class, stringTrim, and number parsing read one whitespace set, . and the multi-line anchors stop at every line terminator, stringSplitLines keeps a trailing carriage return, stringUpper and stringLower apply Unicode's full case mapping, and the i flag folds by JavaScript's canonicalization - record the definition and the Python implementation's deviations in README, and remove bin/regexFuzz.py

- [fe22f88](https://github.com/craigahobbs/bare-script-c/commit/fe22f88) - Write the five out-parameter library functions through one macro, and default a missing boolean argument through the numeric default's expression

- [0d71e32](https://github.com/craigahobbs/bare-script-c/commit/0d71e32) - Parse a group's kind - capturing, non-capturing, lookahead, lookbehind - into one node kind and a negate flag instead of four booleans

- [a8e963c](https://github.com/craigahobbs/bare-script-c/commit/a8e963c) - Drain the five free lists at cleanup through one macro

- [8e95657](https://github.com/craigahobbs/bare-script-c/commit/8e95657) - Write the array buffer pool class as one conditional expression, as the entry pool class already is

- [6a32190](https://github.com/craigahobbs/bare-script-c/commit/6a32190) - Share one strtod-over-a-span helper between number parsing and the JSON decoder

- [3fbcd6a](https://github.com/craigahobbs/bare-script-c/commit/3fbcd6a) - Trap every jump to a missing label past the chunk's return, so the handler reads one line word instead of choosing between two forms

- [1602c76](https://github.com/craigahobbs/bare-script-c/commit/1602c76) - Trim tests: the object-pool test overflows nothing since the pool grew, long keys as literals, the never-NaN double compare inlined, two replacement references already pinned

- [5c5e0dc](https://github.com/craigahobbs/bare-script-c/commit/5c5e0dc) - Return null for numbers past the double range - mathRound, numberToFixed, jsonParse - and for datetimeNew past the Date range, bound mathAcos and mathAsin to -1 to 1, and vendor the parser's number-out-of-range error

- [1ff089a](https://github.com/craigahobbs/bare-script-c/commit/1ff089a) - Add bin/regexFuzz.py, the CPython regex comparison, and re-measure README's fuzz figure with it

- [1a1ee28](https://github.com/craigahobbs/bare-script-c/commit/1a1ee28) - Read three octal digits as an octal escape and report a class range's bounds as CPython does

- [d9060f9](https://github.com/craigahobbs/bare-script-c/commit/d9060f9) - Trim the Unicode whitespace both references trim, not only ASCII's

- [3ba3a08](https://github.com/craigahobbs/bare-script-c/commit/3ba3a08) - Spell a numberToFixed result past the double range as the number's own text, Infinity, as JavaScript's toFixed does

- [484f373](https://github.com/craigahobbs/bare-script-c/commit/484f373) - Report a regexNew error's position in code points, as CPython counts them

- [7f6efe3](https://github.com/craigahobbs/bare-script-c/commit/7f6efe3) - Read replacement references as JavaScript does: two digits only when they name a group, literal text for a reference to no group or to a name in a pattern without any

- [9853019](https://github.com/craigahobbs/bare-script-c/commit/9853019) - Compare an integer argument against its container's size before the cast, and bound array sizes, repeat counts, and JSON indents, so a huge value is out of range on every platform

- [f424a6a](https://github.com/craigahobbs/bare-script-c/commit/f424a6a) - Record the remaining reference disagreements in README's Compatibility section

- [e5f079a](https://github.com/craigahobbs/bare-script-c/commit/e5f079a) - Test the coverage restore of a forgotten model whose lines no longer match it, instead of excluding the line

- [b01d5a5](https://github.com/craigahobbs/bare-script-c/commit/b01d5a5) - Bound numberToFixed's digits in its argument model, so an out-of-range value never reaches the int cast

- [9294ff0](https://github.com/craigahobbs/bare-script-c/commit/9294ff0) - Free the emitter's definite-assignment sets with the chunk, and test and set their bits unguarded

- [913b770](https://github.com/craigahobbs/bare-script-c/commit/913b770) - Hand the library function table its value, return the parse functions' results in one expression, and share the invalid-argument helper in systemPartial

- [d0eac82](https://github.com/craigahobbs/bare-script-c/commit/d0eac82) - Key a reused group name by the alternative that matched, in the match model and in $<name> replacements, as JavaScript does

- [89e186a](https://github.com/craigahobbs/bare-script-c/commit/89e186a) - Let mathRound overflow to Infinity or NaN as JavaScript's does, instead of returning the number unrounded

- [13518e1](https://github.com/craigahobbs/bare-script-c/commit/13518e1) - Resolve a relative URL against a slash-less URL file as both references do: the URL alone

- [011cc7a](https://github.com/craigahobbs/bare-script-c/commit/011cc7a) - Parse a number literal of any length, as both references do

- [4dbdeda](https://github.com/craigahobbs/bare-script-c/commit/4dbdeda) - Reject a class escape as a character range's low bound, as it is already rejected as the high bound

- [cec0da3](https://github.com/craigahobbs/bare-script-c/commit/cec0da3) - Read the control escape \\cA as JavaScript does, and \\c before anything else as a literal backslash

- [e82e9d9](https://github.com/craigahobbs/bare-script-c/commit/e82e9d9) - Read legacy octal escapes as both references do: \\0 with up to two more digits, and \\1 to \\7 inside a character class

- [42a89a6](https://github.com/craigahobbs/bare-script-c/commit/42a89a6) - Report a -v expression's runtime error and stop, reject -m with -l, and match the references' argument-error texts

- [997b845](https://github.com/craigahobbs/bare-script-c/commit/997b845) - Share the suite recipes between the development and release binaries, and link the coverage test binary from the plain test objects

- [010c473](https://github.com/craigahobbs/bare-script-c/commit/010c473) - Drop duplicated test assertions, a fetch-options helper's repeats, an unreachable coverage guard, and the parser's unused includes

- [65c857a](https://github.com/craigahobbs/bare-script-c/commit/65c857a) - Drop unused includes, a redundant builder init, and a dead store; count the string pool's five classes

- [92a1260](https://github.com/craigahobbs/bare-script-c/commit/92a1260) - Drop dead stores and redundant checks in the regex compiler and the runtime's option and include state

- [d63afe7](https://github.com/craigahobbs/bare-script-c/commit/d63afe7) - Re-measure the README's performance tables after the third profile-driven pass

- [da47a47](https://github.com/craigahobbs/bare-script-c/commit/da47a47) - Serve systemGlobalSet and default-radix numberParseInt as intrinsics

- [bfce4e4](https://github.com/craigahobbs/bare-script-c/commit/bfce4e4) - Check a statement against one precomputed limit, so STMT branches once for the count, the limit, and coverage

- [dc87e50](https://github.com/craigahobbs/bare-script-c/commit/dc87e50) - Re-measure the README's performance tables after the simplification pass

- [2705f20](https://github.com/craigahobbs/bare-script-c/commit/2705f20) - Reject a numbered backreference to a group the pattern never defines, with CPython's invalid group reference

- [8a3fa05](https://github.com/craigahobbs/bare-script-c/commit/8a3fa05) - Name all eight opcode intrinsics in the runtime's comments

- [242fa03](https://github.com/craigahobbs/bare-script-c/commit/242fa03) - Give each function argument a slot of its own, so a repeated name is the last argument's and a call never fills past the slots

- [95350f4](https://github.com/craigahobbs/bare-script-c/commit/95350f4) - Build the tests' long strings with bsTestRepeat, and drop a duplicated assertion, a redundant test, and unused includes

- [07c5bb7](https://github.com/craigahobbs/bare-script-c/commit/07c5bb7) - Drop the emitter's object-type guards that the object accessors already apply

- [b8bae95](https://github.com/craigahobbs/bare-script-c/commit/b8bae95) - Normalize a path's parent segments like the references - a pop kept its separator, so a kept .. was popped next

- [a14c1d5](https://github.com/craigahobbs/bare-script-c/commit/a14c1d5) - Drop bsHashBytes's ASCII out-parameter - bsStringNewSize detects ASCII itself

- [b80f49a](https://github.com/craigahobbs/bare-script-c/commit/b80f49a) - Retain a new shared short string once, for the thread's slot - the extra retain leaked it

- [b7a5111](https://github.com/craigahobbs/bare-script-c/commit/b7a5111) - Drop the bootstrap's redundant script reference, initialize parser argument arrays in place, and free the CLI's url data directly

- [867c983](https://github.com/craigahobbs/bare-script-c/commit/867c983) - Write the library's remaining one-expression functions through the macros

- [2126299](https://github.com/craigahobbs/bare-script-c/commit/2126299) - Encode a regex atom's kind as the opcode that matches it once

- [539c232](https://github.com/craigahobbs/bare-script-c/commit/539c232) - Grow the regex trail inside rxTrailNext, as the backtrack stack does

- [2a6d644](https://github.com/craigahobbs/bare-script-c/commit/2a6d644) - Drop two dead stores in rxNodeLength and report a bad \\k escape from one site

- [dc5fe3d](https://github.com/craigahobbs/bare-script-c/commit/dc5fe3d) - Re-measure the README's performance tables after the profile-driven pass

- [665b3ea](https://github.com/craigahobbs/bare-script-c/commit/665b3ea) - Fold every leading NOT of a jumpif condition into the jump's sense

- [f112123](https://github.com/craigahobbs/bare-script-c/commit/f112123) - Add a 192-byte string pool class, and grow an appended string through the pool only up to 128 bytes

- [96b0f29](https://github.com/craigahobbs/bare-script-c/commit/96b0f29) - Run stringCharCodeAt on an ASCII string as an intrinsic

- [cfb279a](https://github.com/craigahobbs/bare-script-c/commit/cfb279a) - Clear every match flag with one fixed-size store sequence rather than a memset call

- [1e43572](https://github.com/craigahobbs/bare-script-c/commit/1e43572) - Keep the regex match trail, backtrack stack, and repeat counters per thread between searches

- [3c8f3fb](https://github.com/craigahobbs/bare-script-c/commit/3c8f3fb) - Free a string's or an object's index only when it has one

- [76ef3c8](https://github.com/craigahobbs/bare-script-c/commit/76ef3c8) - Compile a jump on a comparison to one instruction on the comparison's operands

- [0606ac1](https://github.com/craigahobbs/bare-script-c/commit/0606ac1) - Compare the destination register as a size_t in the emitter's left-operand test, which GCC's -Wsign-compare rejects as an int

- [78e1a66](https://github.com/craigahobbs/bare-script-c/commit/78e1a66) - Share the empty string and the one-byte ASCII strings across a thread

- [02d3111](https://github.com/craigahobbs/bare-script-c/commit/02d3111) - Compile a binary operator's complex left operand into the destination temporary, so a concatenation chain appends in place, and grow a small string through the pool size classes

- [d0528ce](https://github.com/craigahobbs/bare-script-c/commit/d0528ce) - Scan an object's entries by key pointer first, comparing content only on a miss

- [48cffb3](https://github.com/craigahobbs/bare-script-c/commit/48cffb3) - Re-measure the README's performance tables after the object, string, and call opcode work

- [7fa3806](https://github.com/craigahobbs/bare-script-c/commit/7fa3806) - Compile global stringSlice calls to a guarded call opcode

- [7c08adc](https://github.com/craigahobbs/bare-script-c/commit/7c08adc) - Release the keys array the object index test takes, and name the index threshold in two comments

- [4546bc6](https://github.com/craigahobbs/bare-script-c/commit/4546bc6) - Scan an object's entries up to sixteen keys before building its hash index

- [8b8df63](https://github.com/craigahobbs/bare-script-c/commit/8b8df63) - Compile global calls to the six single-shape library intrinsics to guarded call opcodes that run them in place

- [9859e14](https://github.com/craigahobbs/bare-script-c/commit/9859e14) - Keep every threaded-dispatch jump a distinct indirect branch in the release build

- [401acba](https://github.com/craigahobbs/bare-script-c/commit/401acba) - Append in place when a function local holds the only reference to the string on the left of +

- [869d9ef](https://github.com/craigahobbs/bare-script-c/commit/869d9ef) - Store an object's pairs as an insertion-ordered entry array with a content-hash index past eight keys, replacing the packed, list, and treap forms

- [121cb16](https://github.com/craigahobbs/bare-script-c/commit/121cb16) - Add an INCLUDE_EXCLUDE make option that bundles every include but the ones named

- [cb4fd72](https://github.com/craigahobbs/bare-script-c/commit/cb4fd72) - Define the simplification loop as a full-code review with each idea validated and committed or reverted on its own

- [7c4cd94](https://github.com/craigahobbs/bare-script-c/commit/7c4cd94) - Remove a dead empty-builder guard from the JSON string decoder and stray blank lines

- [72f96da](https://github.com/craigahobbs/bare-script-c/commit/72f96da) - Fetch systemFetch arrays and an include statement's includes as one batch over a per-thread libcurl connection pool

- [18d0923](https://github.com/craigahobbs/bare-script-c/commit/18d0923) - Give each test-release suite its own recipe instead of a sub-make with TEST_CLI

- [a1915ba](https://github.com/craigahobbs/bare-script-c/commit/a1915ba) - Split test-release into per-suite targets so one suite can run alone against the release build

- [a86ecd1](https://github.com/craigahobbs/bare-script-c/commit/a86ecd1) - Compile the release one object per source and run the training programs at once so make -j commit parallelizes

- [9a41d12](https://github.com/craigahobbs/bare-script-c/commit/9a41d12) - udpate makefile

- [82fa86e](https://github.com/craigahobbs/bare-script-c/commit/82fa86e) - Score each table against the best language by a fitted effect, and split the README into a user README and DESIGN.md

- [5be2241](https://github.com/craigahobbs/bare-script-c/commit/5be2241) - Drop the coverage row from the runtime memory table

- [c6d49f7](https://github.com/craigahobbs/bare-script-c/commit/c6d49f7) - Drop the perfx README link from the Performance section

- [94c1981](https://github.com/craigahobbs/bare-script-c/commit/94c1981) - Drop the release-build sentence from the Performance introduction

- [eab3e3a](https://github.com/craigahobbs/bare-script-c/commit/eab3e3a) - Open the Performance section with the cross-language claim

- [4914e41](https://github.com/craigahobbs/bare-script-c/commit/4914e41) - Fold the suite time into the benchmark table and tabulate memory and size

- [f85f677](https://github.com/craigahobbs/bare-script-c/commit/f85f677) - Introduce the suite timing table without singling it out

- [e24542b](https://github.com/craigahobbs/bare-script-c/commit/e24542b) - Cut the Performance section's prose and lead with the claims the tables support

- [ed0a1a8](https://github.com/craigahobbs/bare-script-c/commit/ed0a1a8) - Drop the article from the benchmark subsection titles

- [4b707a7](https://github.com/craigahobbs/bare-script-c/commit/4b707a7) - Tighten the Performance section's introduction

- [0be1ffb](https://github.com/craigahobbs/bare-script-c/commit/0be1ffb) - Lead the README's performance section with the cross-language benchmarks

- [754e905](https://github.com/craigahobbs/bare-script-c/commit/754e905) - Document the measurement gate, both loops, and the README refresh; drop the README's release build subsection

- [bce8812](https://github.com/craigahobbs/bare-script-c/commit/bce8812) - Rank the benchmark table against the fastest, abbreviate its columns, and trim the section

- [4b0c625](https://github.com/craigahobbs/bare-script-c/commit/4b0c625) - Show five representative tests in the benchmark table; the mean still covers all eight

- [1fe903f](https://github.com/craigahobbs/bare-script-c/commit/1fe903f) - Combine the include library benchmark tables into one relative to this runtime

- [f2323e1](https://github.com/craigahobbs/bare-script-c/commit/f2323e1) - Lay out the include library benchmark tables like the perfx table

- [67ea15f](https://github.com/craigahobbs/bare-script-c/commit/67ea15f) - Consolidate the README's Performance section around the two suites and restore the perfx README

- [6d83547](https://github.com/craigahobbs/bare-script-c/commit/6d83547) - Cut the perfx README to an overview, the run commands, and the findings

- [98533fd](https://github.com/craigahobbs/bare-script-c/commit/98533fd) - Add perfx, a cross-language application performance suite with a report on time, startup, CPU, and memory

- [af0b304](https://github.com/craigahobbs/bare-script-c/commit/af0b304) - Drop the scope's unread slot count, clamp a reversed slice once, and return the inflated length

- [c750094](https://github.com/craigahobbs/bare-script-c/commit/c750094) - Cover a statement before its kind dispatch, end every chunk through one helper, and let the model keys say when they are filled

- [aeacfb0](https://github.com/craigahobbs/bare-script-c/commit/aeacfb0) - Split the CLI's include path with strtok_r, parse inline code in place, and pair the variable arguments

- [61b5c25](https://github.com/craigahobbs/bare-script-c/commit/61b5c25) - Parse scripts and expressions through one parser call and share the string header setup

- [165afe7](https://github.com/craigahobbs/bare-script-c/commit/165afe7) - Refresh the README's library size and include suite time after the third profile-driven loop

- [b767b67](https://github.com/craigahobbs/bare-script-c/commit/b767b67) - Retain a called function across the call only when it carries closure data

- [46c8169](https://github.com/craigahobbs/bare-script-c/commit/46c8169) - Finish a string builder's buffer as the string it built

- [0d44636](https://github.com/craigahobbs/bare-script-c/commit/0d44636) - Give the regex search larger inline trail, backtrack, and repeat stacks

- [49e1516](https://github.com/craigahobbs/bare-script-c/commit/49e1516) - Dispatch a model node on its one member instead of probing every kind key

- [eed8dec](https://github.com/craigahobbs/bare-script-c/commit/eed8dec) - Refresh the README's markdownParse figures after the replace and scan change

- [dc382a7](https://github.com/craigahobbs/bare-script-c/commit/dc382a7) - Share an unchanged replace result and scan for bytes with memchr

- [d52ae6f](https://github.com/craigahobbs/bare-script-c/commit/d52ae6f) - Note the function constructor's unused name and the code size after the pass

- [47e4f1e](https://github.com/craigahobbs/bare-script-c/commit/47e4f1e) - Unwind the regex trail once per backtrack and tidy the compiler's entry, quantifiers, and repeats

- [abd95f3](https://github.com/craigahobbs/bare-script-c/commit/abd95f3) - Drop the unread function name, parse both datetime forms through one date prefix, and tidy the formatters

- [098d01b](https://github.com/craigahobbs/bare-script-c/commit/098d01b) - Keep argument names in the slots, strip system statements in place, and resolve a coverage count once

- [d47882b](https://github.com/craigahobbs/bare-script-c/commit/d47882b) - Slice through the shared helpers and table the one-expression library functions

- [36a57a6](https://github.com/craigahobbs/bare-script-c/commit/36a57a6) - Build the tests' repeated strings with one helper and tidy their setup

- [6c546ee](https://github.com/craigahobbs/bare-script-c/commit/6c546ee) - Refresh the README's library size and include suite time after the profile-guided pass

- [469c8fa](https://github.com/craigahobbs/bare-script-c/commit/469c8fa) - Decode the bundled models' fixed Huffman codes through a nine-bit table

- [b6e235a](https://github.com/craigahobbs/bare-script-c/commit/b6e235a) - Share an untrimmed string, slice ASCII without a scan, and skip the empty frees

- [4bc28ba](https://github.com/craigahobbs/bare-script-c/commit/4bc28ba) - Refresh the README performance numbers after the simplification pass

- [9c95ba8](https://github.com/craigahobbs/bare-script-c/commit/9c95ba8) - Table the one-expression intrinsics and tidy the coverage, jump, and JSON key helpers

- [3e2330e](https://github.com/craigahobbs/bare-script-c/commit/3e2330e) - Tidy the regex compiler's escape, digit, lookaround, and trail helpers

- [4a278d5](https://github.com/craigahobbs/bare-script-c/commit/4a278d5) - Build the CLI's script source list with compound literals

- [351f447](https://github.com/craigahobbs/bare-script-c/commit/351f447) - Share the tests' actual-versus-expected assertion and clear the log in the execute helper

- [acf8dad](https://github.com/craigahobbs/bare-script-c/commit/acf8dad) - Restore the lazy repeat's dispatch label - the brace after a threaded jump is never covered

- [8c4226c](https://github.com/craigahobbs/bare-script-c/commit/8c4226c) - Initialize a fetch request with a designated initializer

- [859bb9e](https://github.com/craigahobbs/bare-script-c/commit/859bb9e) - Decode only the gzip shape the include generator writes

- [4e7af3b](https://github.com/craigahobbs/bare-script-c/commit/4e7af3b) - Give back a repeat through one scan and match wide class code points without the flags

- [c6e3eb1](https://github.com/craigahobbs/bare-script-c/commit/c6e3eb1) - Tidy the library's argument typing, constants, fetch validation, and array takes

- [04f3c4a](https://github.com/craigahobbs/bare-script-c/commit/04f3c4a) - Partition a function body into blocks in one pass

- [094032a](https://github.com/craigahobbs/bare-script-c/commit/094032a) - Let the operand emitter's slot fallthrough emit the load it duplicated

- [c3d938e](https://github.com/craigahobbs/bare-script-c/commit/c3d938e) - Look up slots and labels by the model's own name strings

- [4096b68](https://github.com/craigahobbs/bare-script-c/commit/4096b68) - Tidy the object lookups, the three-way compares, and the intern helpers

- [356b892](https://github.com/craigahobbs/bare-script-c/commit/356b892) - Find an inserted key with the same lookup the reads use

- [cca3204](https://github.com/craigahobbs/bare-script-c/commit/cca3204) - Do not retain an interned key twice when a built key matches it

- [62d4773](https://github.com/craigahobbs/bare-script-c/commit/62d4773) - Grow every emitter array through one macro

- [57256ae](https://github.com/craigahobbs/bare-script-c/commit/57256ae) - Check clang's release profile before stage 3 reads it

- [f7c1924](https://github.com/craigahobbs/bare-script-c/commit/f7c1924) - Drop the intrinsic express lane - it does not replicate

- [d459cd4](https://github.com/craigahobbs/bare-script-c/commit/d459cd4) - Test a frame register's type before reading its value

- [b8bcfb2](https://github.com/craigahobbs/bare-script-c/commit/b8bcfb2) - Keep the coverage call out of the interpreter's jumps

- [70ccba3](https://github.com/craigahobbs/bare-script-c/commit/70ccba3) - Re-measure the findings taken while PGO was not applying

- [3b5ec2e](https://github.com/craigahobbs/bare-script-c/commit/3b5ec2e) - Count a regex like every other reference

- [d9ff0b2](https://github.com/craigahobbs/bare-script-c/commit/d9ff0b2) - Run the include suites against the release build too

- [02997d7](https://github.com/craigahobbs/bare-script-c/commit/02997d7) - Give GCC's release build the profile it trains

- [ae1ef6e](https://github.com/craigahobbs/bare-script-c/commit/ae1ef6e) - Record the -O3 measurement on GCC and Linux

- [7260146](https://github.com/craigahobbs/bare-script-c/commit/7260146) - Take an intrinsic call without bsCall's frame

- [02b2501](https://github.com/craigahobbs/bare-script-c/commit/02b2501) - Note the resolved-key precondition on the object find

- [8268d3d](https://github.com/craigahobbs/bare-script-c/commit/8268d3d) - Convert numberToString digits exactly past 2^53

- [0677aa8](https://github.com/craigahobbs/bare-script-c/commit/0677aa8) - Make coverage counters atomic

- [5f05f45](https://github.com/craigahobbs/bare-script-c/commit/5f05f45) - Share true and false as chunk constants

- [3514696](https://github.com/craigahobbs/bare-script-c/commit/3514696) - Drop the unused ASCII string flag and copy objects by appending

- [e5a0ac3](https://github.com/craigahobbs/bare-script-c/commit/e5a0ac3) - Emit a no-operand regex instruction in one call

- [366942d](https://github.com/craigahobbs/bare-script-c/commit/366942d) - Write numberToString digits from the end of the buffer

- [f2b4e50](https://github.com/craigahobbs/bare-script-c/commit/f2b4e50) - Store a register with the same assign used everywhere else

- [6ac81d4](https://github.com/craigahobbs/bare-script-c/commit/6ac81d4) - Take a moved or returned temporary in one place

- [f14d690](https://github.com/craigahobbs/bare-script-c/commit/f14d690) - Share the if-expression null branch and the unary opcode lookup

- [86abdd9](https://github.com/craigahobbs/bare-script-c/commit/86abdd9) - Carry out-of-range datetime components in one place

- [ddace52](https://github.com/craigahobbs/bare-script-c/commit/ddace52) - Grow an HTTP response with the string builder

- [2d68227](https://github.com/craigahobbs/bare-script-c/commit/2d68227) - Keep the regex parse tree on the compiler

- [e5773d2](https://github.com/craigahobbs/bare-script-c/commit/e5773d2) - Refresh the README performance numbers after the simplification pass

- [d56f128](https://github.com/craigahobbs/bare-script-c/commit/d56f128) - Keep every regex first set as a bitmask

- [f63fef9](https://github.com/craigahobbs/bare-script-c/commit/f63fef9) - Drop the regex program count, the instruction padding byte, and a redundant array reserve

- [ddd383f](https://github.com/craigahobbs/bare-script-c/commit/ddd383f) - Take a statement's line from its kind object and finish the include statement's branches alike

- [e10a8da](https://github.com/craigahobbs/bare-script-c/commit/e10a8da) - Reject an overflowed chunk when it is finished instead of at each operand allocation

- [aa36a2f](https://github.com/craigahobbs/bare-script-c/commit/aa36a2f) - Drop the regex backtrack entry's unused padding word

- [37f6447](https://github.com/craigahobbs/bare-script-c/commit/37f6447) - Report an invalid library argument and release the validated values in one place

- [fc52062](https://github.com/craigahobbs/bare-script-c/commit/fc52062) - Resolve a system include's text before falling back to the bundled compiled script

- [0cd06c7](https://github.com/craigahobbs/bare-script-c/commit/0cd06c7) - Decode a JSON object member's key and colon in one place

- [5d22c70](https://github.com/craigahobbs/bare-script-c/commit/5d22c70) - Share the object list initialization and lookup table allocation

- [d08209a](https://github.com/craigahobbs/bare-script-c/commit/d08209a) - Build call-site caches as they are allocated and finish a discarded emit as a chunk

- [9e6722d](https://github.com/craigahobbs/bare-script-c/commit/9e6722d) - Build a regex program's first sets and lookbehind bounds at emit and drop the dead close nodes

- [d78d82e](https://github.com/craigahobbs/bare-script-c/commit/d78d82e) - Read definitely assigned slots as bare registers

- [fbc41a0](https://github.com/craigahobbs/bare-script-c/commit/fbc41a0) - Refresh the README performance numbers for register code

- [e95f8ea](https://github.com/craigahobbs/bare-script-c/commit/e95f8ea) - Read call operands a data word at a time and take a moved temporary's value

- [dc28542](https://github.com/craigahobbs/bare-script-c/commit/dc28542) - Compile scripts to register code instead of stack code

- [77223b9](https://github.com/craigahobbs/bare-script-c/commit/77223b9) - Refresh the README performance numbers for the regex program matcher

- [2c5075a](https://github.com/craigahobbs/bare-script-c/commit/2c5075a) - Clear only the matched flags before a regex search, not the spans

- [1265aa1](https://github.com/craigahobbs/bare-script-c/commit/1265aa1) - Dispatch the regex program's handlers through a label table

- [358afa5](https://github.com/craigahobbs/bare-script-c/commit/358afa5) - Match regular expressions by running a compiled program with a backtrack stack

- [12de3d2](https://github.com/craigahobbs/bare-script-c/commit/12de3d2) - Mark expected language-test debug logs with NOTICE

- [74adb5a](https://github.com/craigahobbs/bare-script-c/commit/74adb5a) - Make the runtime thread-safe by keeping its state per thread

- [0eaae3a](https://github.com/craigahobbs/bare-script-c/commit/0eaae3a) - Run the release build as part of make commit

- [a163bcc](https://github.com/craigahobbs/bare-script-c/commit/a163bcc) - Make every include but the parser and linter compile out of the bundled library

- [5a6e817](https://github.com/craigahobbs/bare-script-c/commit/5a6e817) - Emit the bundled include bytes 20 per line

- [e519ad5](https://github.com/craigahobbs/bare-script-c/commit/e519ad5) - Emit the bundled include bytes 16 per line and inline the hex formatting

- [f2fbda3](https://github.com/craigahobbs/bare-script-c/commit/f2fbda3) - Match a repeat of fixed atom-sequence alternatives iteratively so long string literals parse

- [7d5ac5c](https://github.com/craigahobbs/bare-script-c/commit/7d5ac5c) - Report each unit test as it runs and add a quiet dot-per-test mode

- [6510205](https://github.com/craigahobbs/bare-script-c/commit/6510205) - Probe for -Wno-clobbered so clang builds without the unknown-option error

- [5fd6337](https://github.com/craigahobbs/bare-script-c/commit/5fd6337) - Record the second build-flag and training-mix pass in the README

- [a288de9](https://github.com/craigahobbs/bare-script-c/commit/a288de9) - Refresh the README performance numbers and describe the memory profile

- [81bc5e6](https://github.com/craigahobbs/bare-script-c/commit/81bc5e6) - Draw a treap priority only for a node that joins a treap

- [3bb6834](https://github.com/craigahobbs/bare-script-c/commit/3bb6834) - Carry the regex recursion depth in a parameter and charge the step budget at choice points

- [4fe12e3](https://github.com/craigahobbs/bare-script-c/commit/4fe12e3) - Index a wide alternation's alternatives by first code point

- [c692f73](https://github.com/craigahobbs/bare-script-c/commit/c692f73) - Build a regex match's groups object with its lookup table presized

- [d09dbb8](https://github.com/craigahobbs/bare-script-c/commit/d09dbb8) - Fuse a chunk's commonest adjacent instruction pairs in place

- [2f2c865](https://github.com/craigahobbs/bare-script-c/commit/2f2c865) - Compile bundled include models a statement at a time instead of decoding the whole model

- [e0e8354](https://github.com/craigahobbs/bare-script-c/commit/e0e8354) - Restore a forgotten model's statement models before coverage records them

- [87cd867](https://github.com/craigahobbs/bare-script-c/commit/87cd867) - Take the integer remainder for integer modulo operands instead of calling fmod

- [256bac3](https://github.com/craigahobbs/bare-script-c/commit/256bac3) - Cache global stores per site and the coverage global's slot per options

- [e2341e6](https://github.com/craigahobbs/bare-script-c/commit/e2341e6) - Give each alternative its own first-code-point set so an alternation skips the ones that cannot start here

- [a5e50b2](https://github.com/craigahobbs/bare-script-c/commit/a5e50b2) - Load libcurl on the first HTTP fetch instead of linking it

- [c8be5d1](https://github.com/craigahobbs/bare-script-c/commit/c8be5d1) - Keep a script's parser model only where lint or coverage will read it

- [b2adfdd](https://github.com/craigahobbs/bare-script-c/commit/b2adfdd) - Resolve a lookaround's single-code-point body at compile time and match it on the byte path

- [30c2d89](https://github.com/craigahobbs/bare-script-c/commit/30c2d89) - Intern the regex match model's group index keys once instead of formatting them per match

- [450a08a](https://github.com/craigahobbs/bare-script-c/commit/450a08a) - Suppress LTO wrapper notes in release build

- [08783f2](https://github.com/craigahobbs/bare-script-c/commit/08783f2) - Fix make commit

- [1c73121](https://github.com/craigahobbs/bare-script-c/commit/1c73121) - Put the runtime in context against other languages in the README

- [b39e78d](https://github.com/craigahobbs/bare-script-c/commit/b39e78d) - Update the README performance numbers

- [1585223](https://github.com/craigahobbs/bare-script-c/commit/1585223) - Share remaining duplicated helpers across the runtime

- [d700aa3](https://github.com/craigahobbs/bare-script-c/commit/d700aa3) - Intern the library's strings once, append unique regex group names, and share more helpers

- [8d790f7](https://github.com/craigahobbs/bare-script-c/commit/8d790f7) - Bring the README and CLAUDE.md back in line with the code

- [6fb49af](https://github.com/craigahobbs/bare-script-c/commit/6fb49af) - Share the unit tests' fixtures and drop their duplicated checks

- [f596d31](https://github.com/craigahobbs/bare-script-c/commit/f596d31) - Give each binary operator its own handler and inflate with the fixed code directly

- [48b6b2c](https://github.com/craigahobbs/bare-script-c/commit/48b6b2c) - Saturate a regex repeat count instead of overflowing it

- [e6c76b0](https://github.com/craigahobbs/bare-script-c/commit/e6c76b0) - Simplify the runtime: shared helpers, dead code, and a library argument macro

- [8c15a2d](https://github.com/craigahobbs/bare-script-c/commit/8c15a2d) - Release at -O2 and train the profile on the include library test suite

- [bc250be](https://github.com/craigahobbs/bare-script-c/commit/bc250be) - Clear a regex match's captures once per search, not once per start position

- [3e702ec](https://github.com/craigahobbs/bare-script-c/commit/3e702ec) - Rank type names for cross-type comparison and inline release inside value.c

- [7757ec3](https://github.com/craigahobbs/bare-script-c/commit/7757ec3) - Document the interpreter caches, lazy treaps, free lists, and the measured gains

- [0e6e145](https://github.com/craigahobbs/bare-script-c/commit/0e6e145) - Build a regex match model by appending its distinct keys

- [88033d5](https://github.com/craigahobbs/bare-script-c/commit/88033d5) - Keep more freed objects, nodes, arrays, and strings for reuse

- [773587f](https://github.com/craigahobbs/bare-script-c/commit/773587f) - Append JSON indentation in one piece and skip unescaped bytes quickly

- [b6dc4ea](https://github.com/craigahobbs/bare-script-c/commit/b6dc4ea) - Cache global variable reads per site

- [80ef5b3](https://github.com/craigahobbs/bare-script-c/commit/80ef5b3) - Build an object's treap only when a key must be found by content or walked in order

- [f2674e0](https://github.com/craigahobbs/bare-script-c/commit/f2674e0) - Look up model keys by interned pointer and map constants while emitting

- [98c0889](https://github.com/craigahobbs/bare-script-c/commit/98c0889) - Recycle small strings through size-class free lists

- [7629784](https://github.com/craigahobbs/bare-script-c/commit/7629784) - Share the object's packed and tree storage in a union

- [724711e](https://github.com/craigahobbs/bare-script-c/commit/724711e) - Dispatch bytecode through a label table under GNU C

- [4ef4de0](https://github.com/craigahobbs/bare-script-c/commit/4ef4de0) - Strip statement markers from bundled scripts and scan simple regex repeats by kind

- [a06781c](https://github.com/craigahobbs/bare-script-c/commit/a06781c) - Size the value stack at emit time and cache global function slots per call site

- [ea0c056](https://github.com/craigahobbs/bare-script-c/commit/ea0c056) - Take hot library calls without going through invoke

- [1c46fac](https://github.com/craigahobbs/bare-script-c/commit/1c46fac) - Compile scripts to bytecode instead of walking expression trees

- [25a8a74](https://github.com/craigahobbs/bare-script-c/commit/25a8a74) - Store string bytes in a flexible array instead of a separate pointer

- [5471a82](https://github.com/craigahobbs/bare-script-c/commit/5471a82) - Allocate regex nodes in chunks and keep group names compact

- [b19dc97](https://github.com/craigahobbs/bare-script-c/commit/b19dc97) - Cache compiled bundled includes and sort small objects without a treap

- [f8fda51](https://github.com/craigahobbs/bare-script-c/commit/f8fda51) - Embed include models as raw gzip and keep the CLI out of the dylib

- [e8351ab](https://github.com/craigahobbs/bare-script-c/commit/e8351ab) - Stop intern-on-insert of unique JSON keys

- [ab24bcc](https://github.com/craigahobbs/bare-script-c/commit/ab24bcc) - Keep up to 64 function locals on the stack instead of malloc

- [ba59898](https://github.com/craigahobbs/bare-script-c/commit/ba59898) - Specialize CALL0-3 for objectHas, lengths, literals, and objectSet

- [3cae206](https://github.com/craigahobbs/bare-script-c/commit/3cae206) - Intern systemType names so schemaValidate can compare them by pointer

- [20822b3](https://github.com/craigahobbs/bare-script-c/commit/20822b3) - Cut intern-table, string, and include-decode memory on the interpreter hot path

- [7ab8fdf](https://github.com/craigahobbs/bare-script-c/commit/7ab8fdf) - Pack tiny objects and skip CALL2, regex-atom, and system-script overhead

- [7b824e2](https://github.com/craigahobbs/bare-script-c/commit/7b824e2) - Specialize short calls and keep small objects off the treap

- [b75011e](https://github.com/craigahobbs/bare-script-c/commit/b75011e) - Cut eval dispatch, object-insert, and ASCII-regex overhead on the interpreter hot path

- [e790137](https://github.com/craigahobbs/bare-script-c/commit/e790137) - Cut eval, intern, and object-lookup overhead on the interpreter hot path

- [9364d9a](https://github.com/craigahobbs/bare-script-c/commit/9364d9a) - Speed up the interpreter's object, string, regex, and coverage paths

- [21f3b22](https://github.com/craigahobbs/bare-script-c/commit/21f3b22) - Speed up base64.bare's encode and decode hot paths

- [a04b289](https://github.com/craigahobbs/bare-script-c/commit/a04b289) - Speed up gzip.bare's compress and inflate hot paths

- [caa0a99](https://github.com/craigahobbs/bare-script-c/commit/caa0a99) - Compress bundled include models with gzip and base64

- [a942934](https://github.com/craigahobbs/bare-script-c/commit/a942934) - Skip coverage lookup on system scripts and unset only unbound slots

- [d1b9e0c](https://github.com/craigahobbs/bare-script-c/commit/d1b9e0c) - Describe the real PGO mix and collect one profraw per training process

- [6994f87](https://github.com/craigahobbs/bare-script-c/commit/6994f87) - Inline retain/release in the evaluator and keep expression depth local

- [ec53205](https://github.com/craigahobbs/bare-script-c/commit/ec53205) - Give Clang PGO enough value-profile counters for training

- [b1ef249](https://github.com/craigahobbs/bare-script-c/commit/b1ef249) - Cut lookaround and capture-trail overhead in the matcher

- [aa8028d](https://github.com/craigahobbs/bare-script-c/commit/aa8028d) - Fast-path single-code-point lookbehind

- [0080e68](https://github.com/craigahobbs/bare-script-c/commit/0080e68) - Recycle array and object headers through free lists

- [7b6fd43](https://github.com/craigahobbs/bare-script-c/commit/7b6fd43) - Recycle object treap nodes through a free list

- [bc6ad64](https://github.com/craigahobbs/bare-script-c/commit/bc6ad64) - Scan small objects linearly instead of walking the treap

- [a81042f](https://github.com/craigahobbs/bare-script-c/commit/a81042f) - Fast-path retain and release for immediate values

- [1bc30ac](https://github.com/craigahobbs/bare-script-c/commit/1bc30ac) - Add happy-path intrinsics for hot library functions

- [a6355a6](https://github.com/craigahobbs/bare-script-c/commit/a6355a6) - Cache global function lookups at the call site

- [269845e](https://github.com/craigahobbs/bare-script-c/commit/269845e) - Run the performance suite against the release build

- [1b75261](https://github.com/craigahobbs/bare-script-c/commit/1b75261) - Choose the optimization flags by measurement, and install the release build

- [39192c4](https://github.com/craigahobbs/bare-script-c/commit/39192c4) - Add CLAUDE.md

- [b73e7d3](https://github.com/craigahobbs/bare-script-c/commit/b73e7d3) - Add a "make commit" target

- [dd12f00](https://github.com/craigahobbs/bare-script-c/commit/dd12f00) - Match the Python implementation's jsonParse and regexNew messages

- [641769f](https://github.com/craigahobbs/bare-script-c/commit/641769f) - Match the reference include library tests, phrase table, and perf suite

- [99052dc](https://github.com/craigahobbs/bare-script-c/commit/99052dc) - Parse with barescriptParser.bare and bundle the include library

- [97231ef](https://github.com/craigahobbs/bare-script-c/commit/97231ef) - Add the pure-C BareScript runtime
